'use client';

import { useMemo, useState } from 'react';
import { getColumns } from './columns';
import ControlledTable from '@/components/controlled-table';
import { useColumn } from '@/hooks/use-column';
import { useTable } from '@/hooks/use-table';
import { Button } from '@/components/ui/button';
import dynamic from 'next/dynamic';

const TableFooter = dynamic(() => import('@/components/controlled-table/table-footer'), {
  ssr: false,
});

import { useGetAllSubscriptionPlanQuery } from '@/services/subscription-plans';

export const handlePlanDataFormate = (plan: any) => ({
  id: plan?.id,
  title: plan?.name ?? 'N/A',
  isActive: plan?.active ?? false,
  price: plan?.price ?? 'N/A',
  description: plan?.description ?? 'N/A',
  date: plan?.created ?? 'N/A',
  ...plan,
});

export default function SubscriptionPlansTable() {
  const [pageSize, setPageSize] = useState(10);
  const [page, setPage] = useState(1);
  const [searchKeyword, setSearchKeyword] = useState('');

  const { data, isLoading }: any = useGetAllSubscriptionPlanQuery({
    searchKeyword,
    limit: pageSize,
    page,
  });

  const subscriptionPlansData =
    data?.data?.plans?.data?.map?.((plan: any) => handlePlanDataFormate(plan)) || [];

  const {
    selectedRowKeys,
    handleRowSelect,
    handleSelectAll,
    setSelectedRowKeys,
  } = useTable(subscriptionPlansData, pageSize);

  const columns = useMemo(
    () =>
      getColumns({
        data: subscriptionPlansData,
        checkedItems: selectedRowKeys,
        onChecked: handleRowSelect,
        handleSelectAll,
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [selectedRowKeys, handleRowSelect, handleSelectAll]
  );

  const { visibleColumns, checkedColumns, setCheckedColumns } =
    useColumn(columns);

  return (
    <div>
      <ControlledTable
        variant="modern"
        isLoading={isLoading}
        showLoadingText={true}
        data={subscriptionPlansData}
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
            }}
          >
            <Button size="sm" className="dark:bg-gray-300 dark:text-gray-800">
              Delete {selectedRowKeys.length}
              {selectedRowKeys.length > 1
                ? 'Subscription Plans'
                : 'Subscription Plan'}
            </Button>
          </TableFooter>
        }
        className="overflow-hidden rounded-md border border-gray-200 text-sm shadow-sm [&_.rc-table-placeholder_.rc-table-expanded-row-fixed>div]:h-60 [&_.rc-table-placeholder_.rc-table-expanded-row-fixed>div]:justify-center [&_.rc-table-row:last-child_td.rc-table-cell]:border-b-0 [&_thead.rc-table-thead]:border-t-0"
      />
    </div>
  );
}
