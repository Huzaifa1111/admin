'use client';

import { useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import { useTable } from '@/hooks/use-table';
import { Button } from '@/components/ui/button';
import { useColumn } from '@/hooks/use-column';
import { getColumns } from './columns';
import FileFilters from '../file-filters';
import ControlledTable from '@/components/controlled-table';
import {
  useDeleteOrderFileMutation,
  useGetAllOrderFilesQuery,
} from '@/services/orderFiles';
import CsvIcon from '@public/csv-icon.svg';
import toast from 'react-hot-toast';
import { useGetAllWithdrawlReqsQuery } from '@/services/wallet';

const TableFooter = dynamic(() => import('@/components/controlled-table/table-footer'), {
  ssr: false,
});

export const handleFilesDataFormat = (list: any) =>

  list?.map?.((item: any) => ({
    id: item?._id,

    user:{firstName: item?.user?.firstName ?? 'N/A',
    lastName: item?.user?.lastName ?? '',
    profileAvatar: item?.user?.profileAvatar,
    store: item?.user?.store},

    amount:  item?.transactions.reduce((sum:any, transaction:any) => sum + transaction.amount, 0),
    status: item?.status,
    createdAt: item?.createdAt,
    updatedAt: item?.updatedAt,
    transactions: item?.transactions,
    payoutDetails: item?.payoutDetails,
    remarks: item.remarks,

  })
  
  );

export default function FileListTable({ className }: {  className?: string }) {

  // table search
  const [searchKeyword, setSearchKeyword] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('all');
  // pagination
  const [pageSize, setPageSize] = useState(10);
  const [page, setPage] = useState(1);
  // table get api call


  const [queryParams, setQueryParams] = useState({
    searchKeyword,
    limit: pageSize,
    page,
  });


  const { data: files, isLoading } = useGetAllWithdrawlReqsQuery({
    limit: pageSize,
    page,
    searchKeyword: searchKeyword,
    status: selectedStatus
  });
  // formatting table data
  const recordsList = handleFilesDataFormat(files?.data?.data ?? []);
  // search method

  
  const handleSearch = (value: string) => {
    setQueryParams((prev) => ({ ...prev, searchKeyword: value }));
    setSearchKeyword(value);
  };


  // sort method
  const onHeaderCellClick = (value: string) => ({
    onClick: () => {
      handleSort(value);
    },
  });


  const {
    currentPage,
    sortConfig,
    handleSort,
    selectedRowKeys,
    setSelectedRowKeys,
    handleRowSelect,
    handleSelectAll,
  } = useTable(recordsList, pageSize);

  const columns = useMemo(
    () =>
      getColumns({
        data: recordsList,
        sortConfig,
        checkedItems: selectedRowKeys,
        onHeaderCellClick,
        onChecked: handleRowSelect,
        handleSelectAll
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      selectedRowKeys,
      onHeaderCellClick,
      sortConfig.key,
      sortConfig.direction,
      handleRowSelect,
      handleSelectAll,
       
    ]
  );

  const { visibleColumns } = useColumn(columns);

  return (
    <div className={className}>
      <FileFilters onSearch={handleSearch} searchTerm={searchKeyword} setSelectedStatus={setSelectedStatus}
        selectedStatus={selectedStatus} />
      <ControlledTable
        isLoading={isLoading}
        showLoadingText={true}
        data={recordsList}
        // @ts-ignore
        columns={visibleColumns}
        scroll={{ x: 1300 }}
        variant="modern"
        tableLayout="fixed"
        rowKey={(record) => record?.id}
        paginatorOptions={{
          pageSize,
          setPageSize,
          total: files?.data?.totalCount ?? 0,
          current: page,
          onChange: (page: number) => {
            setPage(page);
            setQueryParams({ ...queryParams, page: page });
          },
        }}
         
      />
    </div>
  );
}
