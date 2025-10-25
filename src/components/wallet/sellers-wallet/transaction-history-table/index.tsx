'use client';

import { getColumns } from './columns';
 
 
import { useCallback, useState, useMemo } from 'react';
// import { useColumn } from '@hooks/use-column';
// import { useTable } from '@hooks/use-table';
// import ControlledTable from '@/app/shared/controlled-table/index';
import { PiMagnifyingGlassBold } from 'react-icons/pi';
import { Input } from 'rizzui';
import FilterElement from './filter-element';
import WidgetCard from '@/components/cards/widget-card';
import { useTable } from '@/hooks/use-table';
import { useColumn } from '@/hooks/use-column';
import ControlledTable from '@/components/controlled-table';
import { transactionHistory } from '@/data/transaction-history';
import { useGetAllSellersWalletTotalQuery } from '@/services/wallet';
import { useParams, useSearchParams } from 'next/navigation';
import { useSearchParam } from 'react-use';

const filterState = {
  date: [null, null],
  status: '',
};
export default function TransactionHistoryTable({
  className,
}: {
  className?: string;
}) {
  const [pageSize, setPageSize] = useState(10);
  const [page, setPage] = useState(1);
  const [searchKeyword, setSearchKeyword] = useState('');

  const searchParams = useSearchParams()
  const isAdmin = searchParams.get('isAdmin')

 
  
  

  const { data }: any = useGetAllSellersWalletTotalQuery({
    isAdmin: isAdmin,
    limit: pageSize,
    page,
  });

 
  
  const listData= data?.data?.data || []

  

  const onHeaderCellClick = (value: string) => ({
    onClick: () => {
      handleSort(value);
    },
  });

  const onDeleteItem = useCallback((id: string) => {
    handleDelete(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const {
    isLoading,
    isFiltered,
    tableData,
    currentPage,
    totalItems,
    handlePaginate,
    filters,
    updateFilter,
    searchTerm,
    handleSearch,
    sortConfig,
    handleSort,
    selectedRowKeys,
    handleRowSelect,
    handleSelectAll,
    handleDelete,
    handleReset,
  } = useTable(listData, pageSize, filterState);

  const columns = useMemo(
    () =>
      getColumns({
        data: listData,
        sortConfig,
        checkedItems: selectedRowKeys,
        onHeaderCellClick,
        onDeleteItem,
        onChecked: handleRowSelect,
        handleSelectAll,
        isAdmin : isAdmin ? true : false
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      selectedRowKeys,
      onHeaderCellClick,
      sortConfig.key,
      sortConfig.direction,
      onDeleteItem,
      handleRowSelect,
      handleSelectAll,
    ]
  );

  const { visibleColumns } = useColumn(columns);
  return (
    <WidgetCard
      className={className}
      headerClassName="mb-6 items-start flex-col @[57rem]:flex-row @[57rem]:items-center"
      actionClassSName=""
      titleClassName="w-[19ch]"
      title={ isAdmin ? 'Admin Wallet' : `Total Sellers Wallet (${data?.data?.totalCount || 0})`}
      action={
        <div className="w-full @[35rem]:flex-row @[57rem]:mt-0 ">
          <Input
            className="w-full @[35rem]:w-auto @[70rem]:w-80 "
            type="search"
            inputClassName="h-9"
            placeholder="Search for user details..."
            value={searchTerm}
            onClear={() => handleSearch('')}
            onChange={(event) => handleSearch(event.target.value)}
            clearable
            prefix={<PiMagnifyingGlassBold className="h-4 w-4" />}
          />
        </div>
      }
    >
      <ControlledTable
        variant="modern"
        data={listData}
        isLoading={isLoading}
        showLoadingText={true}
        // @ts-ignore
        columns={visibleColumns}
        paginatorOptions={{
          pageSize,
          setPageSize,
          total: totalItems,
          current: currentPage,
          onChange: (page: number) => handlePaginate(page),
        }}
        className="-mx-5 lg:-mx-7"
      />
    </WidgetCard>
  );
}
