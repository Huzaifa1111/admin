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

const TableFooter = dynamic(() => import('@/components/controlled-table/table-footer'), {
  ssr: false,
});

export const handleFilesDataFormat = (list: any) =>
  list?.map?.((fileData: any) => ({
    id: fileData?._id,
    file: {
      name: fileData?.fileName,
      avatar: CsvIcon,
    },
    customer: {
      firstName: fileData?.user?.[0]?.firstName ?? 'N/A',
      lastName: fileData?.user?.[0]?.lastName ?? '',
      avatar: fileData?.user?.[0]?.profileAvatar,
      store: fileData?.user?.[0]?.store,
    },
    ordersType: fileData?.ordersType,
    ...fileData,
  }));

export default function FileListTable({ className, downLoadOrderFile }: { downLoadOrderFile: any; className?: string }) {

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


  const { data: files, isLoading } = useGetAllOrderFilesQuery({
    limit: pageSize,
    page,
    searchKeyword: searchKeyword,
    status: selectedStatus
  });
  // formatting table data
  const filesList = handleFilesDataFormat(files?.data?.data ?? []);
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

  // delete method
  const [handleDelete] = useDeleteOrderFileMutation();

  const onDeleteItem = async (id: string) => {
    try {
      await handleDelete(id).unwrap();
      toast.success(`Order File Deleted Successfully!`);
    } catch (error: any) {
      toast.error(error?.data?.message ?? "Something went wrong!");
    }
  };

  const {
    currentPage,
    sortConfig,
    handleSort,
    selectedRowKeys,
    setSelectedRowKeys,
    handleRowSelect,
    handleSelectAll,
  } = useTable(filesList, pageSize);

  const columns = useMemo(
    () =>
      getColumns({
        data: filesList,
        sortConfig,
        checkedItems: selectedRowKeys,
        onHeaderCellClick,
        onDeleteItem,
        onChecked: handleRowSelect,
        handleSelectAll,
        downLoadOrderFile,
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
      downLoadOrderFile,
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
        data={filesList}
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
              Download {selectedRowKeys.length}{' '}
              {selectedRowKeys.length > 1 ? 'Files' : 'File'}
            </Button>
          </TableFooter>
        }
      />
    </div>
  );
}
