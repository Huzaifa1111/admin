'use client';

import Image from 'next/image';
import dayjs from 'dayjs';
import { CiSaveDown2 } from 'react-icons/ci';
import { PiDotsThreeOutlineVerticalFill, PiTrashSimple } from 'react-icons/pi';
import { HeaderCell } from '@/components/ui/table';
import { Title, Text } from '@/components/ui/text';
import { Checkbox } from '@/components/ui/checkbox';
import { ActionIcon } from '@/components/ui/action-icon';
import { Button } from '@/components/ui/button';
import { Popover } from '@/components/ui/popover';
import { Badge } from 'rizzui';
import AvatarCard from '@/components/ui/avatar-card';
import OrderInfoModal from '../order-info-modal';
import UpdateOrderFileStatus from '../update-order-file-status';
import { adminRoutes } from '@/config/routes';
import Link from 'next/link';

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
  onDeleteItem: (id: string) => void;
  onHeaderCellClick: (value: string) => void;
  onChecked?: (id: string) => void;
  downLoadOrderFile: any
};

export const getColumns = ({
  data,
  sortConfig,
  checkedItems,
  onDeleteItem,
  onHeaderCellClick,
  handleSelectAll,
  onChecked,
  downLoadOrderFile,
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
      width: 50,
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
      onHeaderCell: () => onHeaderCellClick('customer'),
      dataIndex: 'customer',
      key: 'customer',
      width: 250,
      render: ({ firstName, lastName, avatar, store }: any, row: any) => <AvatarCard
        src={avatar}
        name={`${firstName} ${lastName}`}
        description={<Link href={adminRoutes?.sellers?.profile(row?.id)} >{`Store: ${store?.name}`}</Link>}
      />
    },
    {
      title: <HeaderCell title="Name" />,
      dataIndex: 'file',
      key: 'file',
      width: 420,
      render: (file: any) => (
        <div className="flex items-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gray-100">
            <Image
              src={file?.avatar}
              className="aspect-square"
              width={26}
              height={26}
              alt=""
            />
          </div>
          <div className="ml-3 rtl:ml-0 rtl:mr-3">
            <Title as="h6" className="mb-0.5 !text-sm font-medium">
              {file?.name}
            </Title>
          </div>
        </div>
      ),
    },
    {
      title: <HeaderCell title="order Type" />,
      dataIndex: 'ordersType',
      key: 'ordersType',
      width: 130,
      render: (value: any) => (
        <span className="text-gray-500 uppercase">{value}</span>
      ),
    },

    {
      title: <HeaderCell title="File Status" />,
      dataIndex: 'status',
      key: 'status',
      width: 200,
      render: (value: any) => getStatusBadge(value),
    },
    {
      title: (
        <HeaderCell
          title="Date"
          sortable
          ascending={
            sortConfig?.direction === 'asc' && sortConfig?.key === 'dueDate'
          }
        />
      ),
      onHeaderCell: () => onHeaderCellClick('date'),
      dataIndex: 'date',
      key: 'date',
      width: 200,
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
      width: 100,
      render: (_: string, row: any) => (
        <div className="flex items-center justify-end gap-3">
          {
            row?.status !== "pending" &&
            <OrderInfoModal data={row} />
          }
          <Popover
            placement="left"
            className="z-50 min-w-[140px] px-2 dark:bg-gray-100 [&>svg]:dark:fill-gray-100"
            content={() => (
              <div className="text-gray-900">
                {
                  "pending" === row?.status &&
                  <UpdateOrderFileStatus fileId={row?._id} status={row?.status} />
                }
                <Button
                  variant="text"
                  className="flex w-full items-center justify-start px-2 py-2 hover:bg-gray-100 focus:outline-none dark:hover:bg-gray-50"
                  onClick={() => { downLoadOrderFile(row?.id) }}
                >
                  <CiSaveDown2 className="mr-2 h-5 w-5 text-gray-700" />
                  Download
                </Button>

                <Button
                  variant="text"
                  className="flex w-full items-center justify-start px-2 py-2 hover:bg-gray-100 focus:outline-none dark:hover:bg-gray-50"
                  onClick={() => onDeleteItem(row?.id)}
                >
                  <PiTrashSimple className="mr-2 h-5 w-5 text-gray-500" />
                  Delete
                </Button>
              </div>
            )}
          >
            <ActionIcon variant="text">
              <PiDotsThreeOutlineVerticalFill className="h-[18px] w-[18px] text-gray-500" />
            </ActionIcon>
          </Popover>
        </div>
      ),
    },
  ];
