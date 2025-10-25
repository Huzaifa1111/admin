'use client';

import { useCallback, useMemo, useState } from 'react';
import { getColumns } from './columns';
import ControlledTable from '@/components/controlled-table';
import { useColumn } from '@/hooks/use-column';
import toast from 'react-hot-toast';
import UpsertVariations from '../upsert-variations';
import {
  useDeleteVariationMutation,
  useGetAllVariationsQuery,
} from '@/services/variations';
import { useTable } from '@/hooks/use-table';
import dynamic from 'next/dynamic';

import { Button } from '@/components/ui/button';
const TableFooter = dynamic(() => import('@/components/controlled-table/table-footer'), {
  ssr: false,
});

export const handleVariationsDataFormate = (variation: any) => ({
  id: variation?._id,
  variation: {
    name: variation?.name ?? 'N/A',
    avatar: variation?.profileAvatar,
  },
  isActive: variation?.isActive ?? false,
  slug: variation?.slug ?? 'N/A',
  subVariationsCount: variation?.subVariations?.length ?? '0',
  date: variation?.createdAt ?? 'N/A',
  subVariations: variation?.subVariations,
});

export default function VariationsTable() {
  const [pageSize, setPageSize] = useState(10);
  const [page, setPage] = useState(1);
  const [searchKeyword, setSearchKeyword] = useState('');

  const { data, isLoading }: any = useGetAllVariationsQuery({
    searchKeyword,
    limit: pageSize,
    page,
  });

  const [handleDelete] = useDeleteVariationMutation();

  const VariationsData =
    data?.data?.data?.map?.((Variations: any) =>
      handleVariationsDataFormate(Variations)
    ) || [];

  const onDeleteItem = useCallback(async (id: string) => {
    try {
      await handleDelete?.(id)?.unwrap?.();
      toast?.success(`Variations Deleted Successfully!`);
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
  } = useTable(VariationsData, pageSize);

  const columns = useMemo(
    () =>
      getColumns({
        UpsertVariations,
        data: VariationsData,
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
        data={VariationsData}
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
              {selectedRowKeys.length > 1 ? 'Variations' : 'Variation'}
            </Button>
          </TableFooter>
        }
        className="overflow-hidden rounded-md border border-gray-200 text-sm shadow-sm [&_.rc-table-placeholder_.rc-table-expanded-row-fixed>div]:h-60 [&_.rc-table-placeholder_.rc-table-expanded-row-fixed>div]:justify-center [&_.rc-table-row:last-child_td.rc-table-cell]:border-b-0 [&_thead.rc-table-thead]:border-t-0"
      />
    </div>
  );
}
