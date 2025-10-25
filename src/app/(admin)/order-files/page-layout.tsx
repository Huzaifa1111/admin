'use client';

import { useSearchParams } from 'next/navigation';
import FileGrid from './file-grid';
import FileListTable from './file-list/table';
import { useDownloadOrderFileMutation } from '@/services/orderFiles';
import toast from 'react-hot-toast';

export default function PageLayout() {
  const searchParams = useSearchParams();
  const layout = searchParams.get('layout');
  const isGridLayout = layout?.toLowerCase() === 'grid';
  const [downLoadOrderFile] = useDownloadOrderFileMutation()
  const handleDownload = async (id: string) => {
    try {
      const res = await downLoadOrderFile(id).unwrap();
      const download = () => {
        const link = document.createElement('a');
        link.href = res?.data?.url || '';
        link.rel = 'noopener noreferrer';
        link.click();
      };
      download();
      toast.success(`Order File downloaded Successfully!`);
    } catch (error: any) {
      toast.error(error?.data?.message ?? "Something went wrong!");
    }
  }
  return isGridLayout ? <FileGrid downLoadOrderFile={handleDownload} /> : <FileListTable downLoadOrderFile={handleDownload} />;
}
