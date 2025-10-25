'use client';

import cn from '@/utils/class-names';
import DateCell from '@/components/ui/date-cell';
import { HeaderCell } from '@/components/ui/table';
import WidgetCard from '@/components/cards/widget-card';
import { Badge } from '@/components/ui/badge';
import ControlledTable from '@/components/controlled-table';

export type DataType = {
  id: string;
  origin: {
    country: string;
    countryCode: string;
  };
  destination: {
    country: string;
    countryCode: string;
  };
  date: Date;
  weight: string;
};

export const formatTableData = (data: any = []) => {
  return data?.map?.((file: any) => ({
    id: file?._id,
    fileName: file?.fileOriginalName,
    filePath: file?.filePath,
    status: file?.status,
    ordersType: file?.ordersType,
    createdAt: file?.createdAt,
  }))
}
export const columns = [
  {
    title: <span className="block">Uploaded Date</span>,
    dataIndex: 'createdAt',
    key: 'createdAt',
    width: 200,
    render: (createdAt: Date) => <DateCell date={createdAt} />,
  },
  {
    title: <span className="block">fileName</span>,
    dataIndex: 'fileName',
    key: 'fileName',
    width: 200,
    render: (fileName: string) => <span className="block">{fileName}</span>,
  },
  {
    title: <span className="block">filePath</span>,
    dataIndex: 'filePath',
    key: 'filePath',
    width: 400,
    render: (filePath: string) => <span className="block">{filePath}</span>,
  },
  {
    title: <span className="block">Orders Type</span>,
    dataIndex: 'ordersType',
    key: 'ordersType',
    width: 200,
    render: (ordersType: string) => <span className="block uppercase">{ordersType}</span>,
  },
  {
    title: <HeaderCell title="Status" />,
    dataIndex: 'status',
    key: 'status',
    width: 300,
    render: (status: string) => {
      return (
        <div className="flex items-center gap-1.5 capitalize">
          <Badge
            renderAsDot
            color={status === 'rejected' ? 'danger' : 'success'}
          />
          {status}
        </div>
      );
    },
  },

];

export default function RecentOrderFiles({ orderFiles = [], isLoading }: any) {
  const tableData = formatTableData(orderFiles);
  return (
    <>
      {!!tableData?.length && <WidgetCard
        title={`Recent Order Files Uploaded (${orderFiles?.length ?? 0}) `}
        className={cn('mt-[3.5rem] flex flex-col')}
        headerClassName="widget-card-header flex-col sm:flex-row [&>.ps-2]:ps-0 [&>.ps-2]:w-full sm:[&>.ps-2]:w-auto [&>.ps-2]:mt-3 sm:[&>.ps-2]:mt-0"
      >
        <div
          className={cn('table-wrapper flex-grow', true && '-mx-5 lg:-mx-7')}
        >
          <ControlledTable
            isLoading={isLoading}
            data={tableData}
            columns={columns}
            scroll={{ x: 1300 }}
            sticky={false}
            variant={'modern'}
            className="mt-4 mx-5"
          />
        </div>
      </WidgetCard>}
    </>
  );
}
