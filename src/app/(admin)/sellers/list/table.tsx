'use client';

import { useCallback, useMemo, useState } from 'react';
import { getColumns } from './columns';
import ControlledTable from '@/components/controlled-table';
import { useTable } from '@/hooks/use-table';
import { useColumn } from '@/hooks/use-column';
import { useDeleteSellerMutation, useGetSellersQuery } from '@/services/seller';
import toast from 'react-hot-toast';
import UpdateSeller from '../edit-seller';
import dynamic from 'next/dynamic';
import { Button } from '@/components/ui/button';

// dynamic import
const FilterElement = dynamic(() => import('./filter-element'), { ssr: false });

const TableFooter = dynamic(() => import('@/components/controlled-table/table-footer'), {
  ssr: false,
});

export const handleSellerDataFormate = (seller: any) => ({
  id: seller?._id,
  seller: {
    firstName: seller?.firstName ?? 'N/A',
    lastName: seller?.lastName ?? '',
    avatar: seller?.profileAvatar,
  },
  email: seller?.email ?? 'N/A',
  mobile: seller?.mobile ?? 'N/A',
  country: {
    name: seller?.country?.name ?? 'N/A',
    countryId: seller?.country?.countryId,
  },
  passCode: seller?.passCode ?? 'N/A',
  date: seller?.createdAt ?? 'N/A',
  isVerified: seller?.isVerified ? 'Verified' : 'Not Verified',
  isBlocked: seller?.isBlocked ? 'Blocked' : 'UnBlocked',
  storeStatus: seller?.store?.status || 'N/A',
});

export const handleDataFormat = (seller: any) =>
  handleSellerDataFormate(seller);

const filterState = {
  price: ['', ''],
  createdAt: [null, null],
  updatedAt: [null, null],
  status: '',
};

export default function SellersListTable() {
  const [pageSize, setPageSize] = useState(10);
  const [page, setPage] = useState(1);
  const [searchKeyword, setSearchKeyword] = useState('');
  const [checkedItems, setCheckedItems] = useState<string[]>([]);
  const [searchfilters, setSearchFilters] = useState<any>({});


  const { data, isLoading }: any = useGetSellersQuery({
    searchKeyword,
    limit: pageSize,
    page,
  });


  const [queryParams, setQueryParams] = useState({
    searchKeyword,
    limit: pageSize,
    page,
  });

  const handleSearch = (value: string) => {
    setQueryParams((prev) => ({ ...prev, searchKeyword: value }));
    setSearchKeyword(value);
  };

  const [handleDelete] = useDeleteSellerMutation();

  const sellersData =
    data?.data?.data?.map?.((seller: any) => handleDataFormat(seller)) || [];

  const onHeaderCellClick = (value: string) => ({});

  const onDeleteItem = useCallback(async (id: string) => {
    try {
      await handleDelete?.(id)?.unwrap?.();
      toast?.success(`Seller Deleted Successfully!`);
    } catch (error: any) {
      toast?.error(error?.data?.message);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onChecked = (
    event: React.ChangeEvent<HTMLInputElement>,
    id: string
  ) => {
    if (event.target.checked) {
      setCheckedItems((prevItems) => [...prevItems, id]);
    } else {
      setCheckedItems((prevItems) => prevItems.filter((item) => item !== id));
    }
  };


  const handleApplyFilter = () => {
    setQueryParams((prev) => ({
      ...prev,
      ...searchfilters,
    }));
  };

  const handleResetFilter = () => {
    setSearchFilters({});
    setQueryParams((prev: any) => ({
      searchKeyword: '',
      limit: pageSize,
      page
    }));
  };

  const {
    isFiltered,
    filters,
    updateFilter,
    sortConfig,
    handleRowSelect,
    selectedRowKeys,
    handleSelectAll,
    setSelectedRowKeys,
    handleReset,
  } = useTable(sellersData, pageSize, filterState);

  const columns = useMemo(
    () =>
      getColumns({
        data: sellersData,
        UpdateSeller,
        sortConfig,
        checkedItems: selectedRowKeys,
        onHeaderCellClick,
        onDeleteItem,
        onChecked: handleRowSelect,
        handleSelectAll,
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      onHeaderCellClick,
      sortConfig?.key,
      sortConfig?.direction,
      onDeleteItem,
      onChecked,
    ]
  );

  const { visibleColumns, checkedColumns, setCheckedColumns } =
    useColumn(columns);

  return (
    <div>
      <ControlledTable
        variant="modern"
        isLoading={isLoading}
        showLoadingText={true}
        data={sellersData}
        // @ts-ignore
        columns={visibleColumns}
        paginatorOptions={{
          pageSize,
          setPageSize,
          total: data?.data?.totalCount,
          current: page,
          onChange: (page: number) => setPage(page),
        }}
        filterOptions={{
          handleApplyFilter,
          handleResetFilter,
          searchTerm: searchKeyword,
          onSearchClear: () => {
            handleSearch('');
          },
          onSearchChange: (event) => {
            handleSearch(event?.target?.value);
          },
          hasSearched: !!searchKeyword?.length,
          columns,
          checkedColumns,
          setCheckedColumns,
        }}
        filterElement={
          <FilterElement
            isFiltered={isFiltered}
            filters={filters}
            updateFilter={updateFilter}
            handleReset={handleReset}
          />
        }
        className={
          'overflow-hidden rounded-md border border-gray-200 text-sm shadow-sm [&_.rc-table-placeholder_.rc-table-expanded-row-fixed>div]:h-60 [&_.rc-table-placeholder_.rc-table-expanded-row-fixed>div]:justify-center [&_.rc-table-row:last-child_td.rc-table-cell]:border-b-0 [&_thead.rc-table-thead]:border-t-0'
        }
        tableFooter={
          <TableFooter
            isAdmin={false}
            checkedItems={selectedRowKeys}
            handleDelete={(ids: string[]) => {
              setSelectedRowKeys([]);
              handleDelete(ids);
            }}
          >
            <Button size="sm" className="dark:bg-gray-300 dark:text-gray-800">
              Delete {selectedRowKeys.length}{' '}
              {selectedRowKeys.length > 1 ? 'Sellers' : 'Seller'}
            </Button>
          </TableFooter>
        }
      />
    </div>
  );
}
