'use client';

 import dayjs from 'dayjs';
  import { HeaderCell } from '@/components/ui/table';
import { Title, Text } from '@/components/ui/text';
import { Checkbox } from '@/components/ui/checkbox';
import { ActionIcon } from '@/components/ui/action-icon';
import { Button } from '@/components/ui/button';
import { Popover } from '@/components/ui/popover';
import { Badge } from 'rizzui';
import AvatarCard from '@/components/ui/avatar-card';
import OrderInfoModal from '../order-info-modal';
 import { adminRoutes } from '@/config/routes';
import Link from 'next/link';
import UploadButton from '@/components/upload-button';
import UpdateRequestModal from '../UpdateRequestModal';


// get status badge
function getStatusBadge(status: string) {
  switch (status?.toString()) {
    case 'pending':
      return (
        <div className="flex items-center">
          <Badge color="warning" renderAsDot />
          <Text className="ms-2 font-medium text-orange-dark">Pending</Text>
        </div>
      );
    case 'processing':
      return (
        <div className="flex items-center">
          <Badge color="warning" renderAsDot />
          <Text className="ms-2 font-medium text-orange-dark">Processing</Text>
        </div>
      );
    case 'accepted':
      return (
        <div className="flex items-center">
          <Badge color="success" renderAsDot />
          <Text className="ms-2 font-medium text-green-dark">Accepted</Text>
        </div>
      );
    case 'completed':
      return (
        <div className="flex items-center">
          <Badge color="success" renderAsDot />
          <Text className="ms-2 font-medium text-green-dark">Completed</Text>
        </div>
      );
    case 'rejected':
      return (
        <div className="flex items-center">
          <Badge color="danger" renderAsDot />
          <Text className="ms-2 font-medium text-red-dark">Rejected</Text>
        </div>
      );
    case 'partial_completed':
      return (
        <div className="flex items-center">
          <Badge color="secondary" renderAsDot />
          <Text className="ms-2 font-medium text-[#7928ca]">Partial Completed</Text>
        </div>
      );
    default:
      return (
        <div className="flex items-center">
          <Badge renderAsDot className="bg-gray-400" />
          <Text className="ms-2 font-medium text-gray-600">N/A</Text>
        </div>
      );
  }
}

type Columns = {
  data: any[];
  sortConfig?: any;
  handleSelectAll: any;
  checkedItems: string[];
  onHeaderCellClick: (value: string) => void;
  onChecked?: (id: string) => void;
};

export const getColumns = ({
  data,
  sortConfig,
  checkedItems,
  onHeaderCellClick,
  handleSelectAll,
  onChecked,
  
}: Columns) => [
    {
      title: (
        <div className="ps-2">
          <Checkbox
            className="cursor-pointer"
            checked={checkedItems?.length === data?.length}
            onChange={handleSelectAll}
          />
        </div>
      ),
      dataIndex: 'checked',
      key: 'checked',
      width: 20,
      render: (_: any, row: any) => (
        <div className="inline-flex ps-2">
          <Checkbox
            className="cursor-pointer"
            checked={checkedItems?.includes(row?.id)}
            {...(onChecked && { onChange: () => onChecked(row?.id) })}
          />
        </div>
      ),
    },
    {
      title: <HeaderCell title="Seller Info" />,
      onHeaderCell: () => onHeaderCellClick('user'),
      dataIndex: 'user',
      key: 'user',
      width: 50,
      render: ({ firstName, lastName, store, profileAvatar }: any, row: any) => <AvatarCard
        src={profileAvatar}
        name={`${firstName} ${lastName}`}
        description={<Link href={adminRoutes?.sellers?.profile(row?.id)} >{`Store: ${store?.name}`}</Link>}
      />
    },
    
    {
      title: <HeaderCell title="Total Amount" />,
      dataIndex: 'amount',
      key: 'amount',
      width: 50,
      render: (value: any) => (
        <span className="text-gray-500 uppercase">{value} AED</span>
      ),
    },

    {
      title: <HeaderCell title="Status" />,
      dataIndex: 'status',
      key: 'status',
      width: 50,
      render: (value: any) => getStatusBadge(value),
    },
    {
      title: (
        <HeaderCell
          title="Requested Date"
          sortable
          ascending={
            sortConfig?.direction === 'asc' && sortConfig?.key === 'dueDate'
          }
        />
      ),
      onHeaderCell: () => onHeaderCellClick('date'),
      dataIndex: 'createdAt',
      key: 'createdAt',
      width:80,
      render: (value: Date) => (
        <>
          <Text className="mb-1 text-gray-500">
            {dayjs(value).format('DD MMM YYYY HH:mm:ss')}
          </Text>
        </>
      ),
    },
    {
      title: <></>,
      dataIndex: 'action',
      key: 'action',
      width: 60,
      render: (_: string, row: any) => (
        <div className="flex items-center items-start gap-3">
          {
            row?.status !== "pending" &&
            <OrderInfoModal data={row} />
          }
        <UploadButton modalView={<UpdateRequestModal data={row} />} />

          
        </div>
      ),
    },
  ];
