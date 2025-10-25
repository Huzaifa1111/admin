'use client';

import Spinner from '@/components/ui/spinner';
import { fileGridData } from '@/data/file-grid-data';
import FileFilters from '../file-filters';
import { useGrid } from './use-grid';
import Grid from './grid';
import {
  useDeleteOrderFileMutation,
  useGetAllOrderFilesQuery,
} from '@/services/orderFiles';
import { handleFilesDataFormat } from '../file-list/table';
import toast from 'react-hot-toast';

const tableDataPerPage = 30;

export default function FileGrid({ downLoadOrderFile }: any) {
  const { searchTerm, handleSearch } = useGrid(fileGridData, tableDataPerPage);
  // delete method
  const [handleDelete] = useDeleteOrderFileMutation();
  const { data: files, isLoading } = useGetAllOrderFilesQuery({});
  const filesList = handleFilesDataFormat(files?.data?.data ?? []);

  const onDeleteItem = async (id: string) => {
    try {
      await handleDelete(id).unwrap();
      toast.success(`Order File Deleted Successfully!`);
    } catch (error: any) {
      toast.error(error?.data?.message ?? "Something went wrong!");
    }
  };

  if (isLoading) {
    return (
      <div className="grid h-32 flex-grow place-content-center items-center">
        <Spinner size="xl" />
      </div>
    );
  }

  return (
    <>
      <FileFilters onSearch={handleSearch} searchTerm={searchTerm} />
      <Grid data={filesList} onDeleteItem={onDeleteItem} downLoadOrderFile={downLoadOrderFile} />
    </>
  );
}
