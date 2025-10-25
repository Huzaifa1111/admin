'use client';

import { useCallback, useMemo, useState } from 'react';
import { getColumns } from './columns';
import ControlledTable from '@/components/controlled-table';
import { useColumn } from '@/hooks/use-column';
import toast from 'react-hot-toast';
import UpsertOnDemand from '../upsert-onDemand';
import { Button } from '@/components/ui/button';
const TableFooter = dynamic(() => import('@/components/controlled-table/table-footer'), {
  ssr: false,
});
import {
  useDeleteOnDemandMutation,
  useGetAllOnDemandsQuery,
} from '@/services/onDemand';
import { useTable } from '@/hooks/use-table';
import dynamic from 'next/dynamic';

export const handleOnDemandDataFormate = (onDemand: any) => ({
  id: onDemand?._id,
  title: onDemand?.title ?? 'N/A',
  productType: onDemand?.productType ?? 'N/A',
  quantity: onDemand?.qty ?? 'N/A',
  slug: onDemand?.slug ?? 'N/A',
  message: onDemand?.message ?? 'N/A',
  referrenceLink: onDemand?.referrenceLink ?? 'N/A',
  status: onDemand?.status ?? 'N/A',
  date: onDemand?.createdAt ?? 'N/A',
  variations: onDemand?.variations ?? [],
  reason: onDemand?.reason,
  customer: {
    firstName: onDemand?.user?.[0]?.firstName ?? 'N/A',
    lastName: onDemand?.user?.[0]?.lastName ?? '',
    avatar: onDemand?.user?.[0]?.profileAvatar,
    storeName: onDemand?.user?.[0]?.store?.name ?? "N/A",
    storeLink: onDemand?.user?.[0]?.store?.link ?? "N/A",
  },
});

export default function OnDemandTable() {
  const [pageSize, setPageSize] = useState(10);
  const [page, setPage] = useState(1);
  const [searchKeyword, setSearchKeyword] = useState('');

  const { data, isLoading }: any = useGetAllOnDemandsQuery({
    searchKeyword,
    limit: pageSize,
    page,
  });

  const [handleDelete] = useDeleteOnDemandMutation();

  const onDemandData =
    data?.data?.data?.map?.((brand: any) => handleOnDemandDataFormate(brand)) ||
    [];

  const onDeleteItem = useCallback(async (id: string) => {
    try {
      await handleDelete?.(id)?.unwrap?.();
      toast?.success(`brand Deleted Successfully!`);
    } catch (error: any) {
      toast?.error(error?.data?.message);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const {
    selectedRowKeys,
    handleRowSelect,
    handleSelectAll,
    setSelectedRowKeys,
  } = useTable(onDemandData, pageSize);

  const columns = useMemo(
    () =>
      getColumns({
        UpsertOnDemand,
        data: onDemandData,
        checkedItems: selectedRowKeys,
        onDeleteItem,
        onChecked: handleRowSelect,
        handleSelectAll,
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [selectedRowKeys, onDeleteItem, handleRowSelect, handleSelectAll]
  );

  const { visibleColumns, checkedColumns, setCheckedColumns } =
    useColumn(columns);

  return (
    <div>
      <ControlledTable
        variant="modern"
        isLoading={isLoading}
        showLoadingText={true}
        data={onDemandData}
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
          searchTerm: searchKeyword,
          onSearchClear: () => {
            setSearchKeyword('');
          },
          onSearchChange: (event) => {
            setSearchKeyword(event?.target?.value);
          },
          hasSearched: !!searchKeyword?.length,
          columns,
          checkedColumns,
          setCheckedColumns,
        }}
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
              {selectedRowKeys.length > 1
                ? 'On Demand products'
                : 'On Demand product'}
            </Button>
          </TableFooter>
        }
        className="overflow-hidden rounded-md border border-gray-200 text-sm shadow-sm [&_.rc-table-placeholder_.rc-table-expanded-row-fixed>div]:h-60 [&_.rc-table-placeholder_.rc-table-expanded-row-fixed>div]:justify-center [&_.rc-table-row:last-child_td.rc-table-cell]:border-b-0 [&_thead.rc-table-thead]:border-t-0"
      />
    </div>
  );
}
