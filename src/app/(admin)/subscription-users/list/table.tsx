'use client';

import { useCallback, useMemo, useState } from 'react';
import { getColumns } from './columns';
import ControlledTable from '@/components/controlled-table';
import { useColumn } from '@/hooks/use-column';
import toast from 'react-hot-toast';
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
import { useGetSubscriptionUsersQuery } from '@/services/subscription-plans';
import FilterDropDown from '../filter-dropdown';


export const handleDataFormate = (item: any) => ({
  id: item?.id,
  title: item?.title ?? 'N/A',
  price: item?.amount ?? 'N/A',
  currency: item?.currency ?? 'N/A',
  startDate: item?.current_period_start ?? 'N/A',
  endDate: item?.current_period_end ?? 'N/A',
  userEmail: item?.user?.email ?? 'N/A',
  userName: item?.user?.firstName + " " + item?.user?.lastName ?? 'N/A',
  userId: item?.user?._id,
  userStoreName: item?.user?.store?.name ?? 'N/A',
  customerId: item?.customerId ?? 'N/A',
  status: item?.status ?? 'N/A',
  invoiceStatus: item?.invoiceStatus,
  invoicePdf: item?.invoicePdf
});

export default function SubscriptionUsersTable() {
  const [pageSize, setPageSize] = useState(10);
  const [page, setPage] = useState(1);
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [searchKeyword, setSearchKeyword] = useState('');



  const { data, isLoading }: any = useGetSubscriptionUsersQuery({
    status: selectedStatus,
    limit: pageSize,
  });

  const [handleDelete] = useDeleteOnDemandMutation();

  const subscribedUsersData = data?.data?.data?.map?.((item: any) => handleDataFormate(item)) || [];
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
  } = useTable(subscribedUsersData, pageSize);

  const columns = useMemo(
    () =>
      getColumns({
        data: subscribedUsersData,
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

      <div className="order-2 mb-2 ml-auto mr-2 flex basis-1/2 items-center justify-end gap-3 md:order-3 md:mr-0 md:basis-auto	md:gap-5">
        <FilterDropDown
          selectedStatus={selectedStatus}
          setSelectedStatus={setSelectedStatus}
        />
        {/* <ViewSwitcher /> */}
      </div>

      <ControlledTable
        variant="modern"
        isLoading={isLoading}
        showLoadingText={true}
        data={subscribedUsersData}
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
