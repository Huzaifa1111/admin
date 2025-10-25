'use client';
import { HeaderCell } from '@/components/ui/table';
import AvatarCard from '@/components/ui/avatar-card';
import DateCell from '@/components/ui/date-cell';
import { Badge } from '@/components/ui/badge';
import ControlledTable from '@/components/controlled-table';
import cn from '@/utils/class-names';
import WidgetCard from '@/components/cards/widget-card';
import { handleSellerDataFormate } from '../../list/table';

interface PersonalInfoProps {
  sellerData: any;
  isLoading?: boolean;
  className?: string;
}

const statusColors: any = {
  pending: 'warning',
  otp_verified: 'success',
  verified: 'success',
  rejected: 'danger',
};

const getStoreColumns = () => [
  {
    title: <HeaderCell title="Date" />,
    dataIndex: 'date',
    key: 'date',
    width: 250,
    render: (value: Date) => <DateCell date={value} />,
  },
  {
    title: <HeaderCell title="Store" />,
    dataIndex: 'store',
    key: 'store',
    width: 150,
    render: (store: any) => (
      <AvatarCard src={store?.logo ?? ''} name={store?.name ?? ''} />
    ),
  },
  {
    title: <HeaderCell title="Address" />,
    dataIndex: 'address',
    key: 'address',
    width: 300,
    render: (address: string) => <p>{address}</p>,
  },


  {
    title: <HeaderCell title="Verify Type" />,
    dataIndex: 'verifyType',
    key: 'verifyType',
    width: 200,
    render: (verifyType: string) => <p>{verifyType}</p>,
  },

  {
    title: <HeaderCell title="Business Email" />,
    dataIndex: 'email',
    key: 'email',
    width: 200,
    render: (email: string) => <p>{email}</p>,
  },
  {
    title: <HeaderCell title="link" />,
    dataIndex: 'link',
    key: 'link',
    width: 200,
    render: (link: string) => (
      <a target="_blank" href={link}>
        {link}
      </a>
    ),
  },

  {
    title: <HeaderCell title="Store Status" />,
    dataIndex: 'status',
    key: 'status',
    width: 300,
    render: (status: string) => {
      return (
        <div className="flex items-center gap-1.5 capitalize">
          <Badge renderAsDot color={statusColors?.[status] ?? 'info'} />
          {status}
        </div>
      );
    },
  },
];
const getSellerColumns = () => [
  {
    title: <HeaderCell title="Date" />,
    dataIndex: 'date',
    key: 'date',
    width: 250,
    render: (value: Date) => <DateCell date={value} />,
  },
  {
    title: <HeaderCell title="Seller" />,
    dataIndex: 'seller',
    key: 'seller',
    width: 400,
    render: (seller: any) => (
      <AvatarCard
        src={seller?.avatar ?? ''}
        name={`${seller?.firstName} ${seller?.lastName}`}
      />
    ),
  },
  {
    title: <HeaderCell title="mobile" />,
    dataIndex: 'mobile',
    key: 'mobile',
    width: 250,
    render: (mobile: string) => mobile,
  },
  {
    title: <HeaderCell title="Email" />,
    dataIndex: 'email',
    key: 'email',
    width: 250,
    render: (email: string) => email,
  },
  {
    title: <HeaderCell title="Country" />,
    dataIndex: 'country',
    key: 'country',
    width: 250,
    render: (country: any) => country?.name,
  },
  {
    title: <HeaderCell title="Blocked Status" />,
    dataIndex: 'isBlocked',
    key: 'isBlocked',
    width: 300,
    render: (isBlocked: string) => {
      return (
        <div className="flex items-center gap-1.5 capitalize">
          <Badge
            renderAsDot
            color={isBlocked === 'Blocked' ? 'danger' : 'success'}
          />
          {isBlocked}
        </div>
      );
    },
  },

];

export default function PersonalInformation({
  sellerData = {},
  isLoading = false,
}: PersonalInfoProps) {

  const storeCols = getStoreColumns()
  const sellerCols = getSellerColumns()

  const storeData = [
    {
      id: 1,
      store: {
        name: sellerData?.store?.name,
        logo: sellerData?.store?.logo,
      },
      date: sellerData?.store?.createdAt,
      address: sellerData?.store?.address,
      verifyType: sellerData?.store?.verifyType,
      link: sellerData?.store?.link,
      email: sellerData?.store?.email || '-',
      status: sellerData?.store?.status?.replace('_', ' '),
    },
  ];

  const sellerDataList = [
    { ...handleSellerDataFormate(sellerData), mobile: sellerData?.mobile },
  ];

  return (
    <>
      {sellerDataList && <WidgetCard
        title={'Seller Information'}
        className={cn('mt-[3.5rem] flex flex-col')}
        headerClassName="widget-card-header flex-col sm:flex-row [&>.ps-2]:ps-0 [&>.ps-2]:w-full sm:[&>.ps-2]:w-auto [&>.ps-2]:mt-3 sm:[&>.ps-2]:mt-0"
      >
        <div
          className={cn('table-wrapper flex-grow', true && '-mx-5 lg:-mx-7')}
        >
          <ControlledTable
            isLoading={isLoading}
            data={sellerDataList}
            columns={sellerCols}
            scroll={{ x: 1300 }}
            sticky={false}
            variant={'modern'}
            className="mt-4 mx-5"
          />
        </div>
      </WidgetCard>}


      {sellerData?.store && <WidgetCard
        title={'Store Information'}
        className={cn('mt-[3.5rem] flex flex-col')}
        headerClassName="widget-card-header flex-col sm:flex-row [&>.ps-2]:ps-0 [&>.ps-2]:w-full sm:[&>.ps-2]:w-auto [&>.ps-2]:mt-3 sm:[&>.ps-2]:mt-0"
      >
        <div
          className={cn('table-wrapper flex-grow', true && '-mx-5 lg:-mx-7')}
        >
          <ControlledTable
            isLoading={isLoading}
            data={storeData}
            columns={storeCols}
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
