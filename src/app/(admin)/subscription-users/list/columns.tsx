import { HeaderCell } from '@/components/ui/table';
import { Badge } from 'rizzui';
import { Text } from '@/components/ui/text';
import { Checkbox } from '@/components/ui/checkbox';
import AvatarCard from '@/components/ui/avatar-card';
import Link from 'next/link';
import { adminRoutes } from '@/config/routes';
import { epochToHumanReadable } from '@/utils/epoc-date-converter';
import { PiEyeBold } from 'react-icons/pi';


type Columns = {
  data: any[];
  handleSelectAll: any;
  checkedItems: string[];
  onDeleteItem: (id: string) => void;
  onChecked?: (id: string) => void;
};


// get status badge
function getStatusBadge(status: string) {

  switch (status?.toString()) {
    case 'active':
      return (
        <div className="flex items-center">
          <Badge color="success" renderAsDot />
          <Text className="ms-2 font-medium text-green-dark">Active</Text>
        </div>
      );

    case 'past_due':
      return (
        <div className="flex items-center">
          <Badge color="warning" renderAsDot />
          <Text className="ms-2 font-medium text-orange-dark">Expired</Text>
        </div>
      );
    case 'canceled':
      return (
        <div className="flex items-center">
          <Badge color="danger" renderAsDot />
          <Text className="ms-2 font-medium text-red-dark">Cancelled</Text>
        </div>
      );
    default:
      return (
        <div className="flex items-center">
          <Badge renderAsDot className="bg-gray-400" />
          <Text className="ms-2 font-medium text-gray-600">Expired</Text>
        </div>
      );
  }
}

function getInvoiceStatusBadge(status: string) {
  switch (status?.toString()) {
    case 'paid':
      return (
        <div className="flex items-center">
          <Badge color="success" renderAsDot />
          <Text className="ms-2 font-medium text-green-dark">Paid</Text>
        </div>
      );

    case 'draft':
      return (
        <div className="flex items-center">
          <Badge color="danger" renderAsDot />
          <Text className="ms-2 font-medium text-danger-dark">Draft (Un Paid)</Text>
        </div>
      );

    default:
      return (
        <div className="flex items-center">
          <Badge renderAsDot className="bg-gray-400" />
          <Text className="ms-2 font-medium text-gray-600">Expired</Text>
        </div>
      );
  }
}

export const getColumns = ({

  data,
  checkedItems,
  onDeleteItem,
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
      title: <HeaderCell title="Start Date" />,
      dataIndex: 'startDate',
      key: 'startDate',
      width: 300,
      render: (value: Date) => (
        <Text className="mb-1 font-medium text-gray-700 text-gray-700">
          {epochToHumanReadable(value)}
        </Text>
      ),
    },

    {
      title: <HeaderCell title="End Date" />,
      dataIndex: 'endDate',
      key: 'endDate',
      width: 300,
      render: (value: Date) => (
        <Text className="mb-1 font-medium text-gray-700 text-gray-700">
          {epochToHumanReadable(value)}
        </Text>
      ),
    },

    {
      title: <HeaderCell title="Seller" />,
      dataIndex: 'item',
      key: 'item',
      width: 400,
      render: (_: any, row: any) => (
        <AvatarCard src={row?.userName} name={`${row?.userName}`} description={
          <a target='_blank' href={adminRoutes?.sellers?.profile(row?.userId)} className='capitalize'>
            {row?.userStoreName}
          </a>
        }
          avatarProps={{
            name: row?.userName ?? 'N/A',
            size: 'lg',
            className: 'rounded-lg',
          }} />
      ),
    },
    {
      title: <HeaderCell title="Seller Email" />,
      dataIndex: 'userEmail',
      key: 'userEmail',
      width: 400,
      render: (userEmail: string) => userEmail,
    },

    {
      title: <HeaderCell title="Price" />,
      dataIndex: 'price',
      key: 'price',
      width: 300,
      render: (_: string, row: any) => row?.price + " " + row?.currency,
    },


    {
      title: <HeaderCell title="Stripe Customer ID" />,
      dataIndex: 'customerId',
      key: 'customerId',
      width: 300,
      render: (customerId: string) => customerId,
    },

    {
      title: <HeaderCell title="Status" />,
      dataIndex: 'status',
      key: 'status',
      width: 300,
      render: (status: string) => getStatusBadge(status),
    },

    {
      title: <HeaderCell title="Invoice Status" />,
      dataIndex: 'invoiceStatus',
      key: 'invoiceStatus',
      width: 300,
      render: (invoiceStatus: string) => getInvoiceStatusBadge(invoiceStatus),
    },

    {
      // Need to avoid this issue -> <td> elements in a large <table> do not have table headers.
      title: <HeaderCell title="Actions" />,
      dataIndex: 'invoicePdf',
      key: 'invoicePdf',
      width: 200,
      render: (invoicePdf: string) => (
        <div className="flex gap-3 pe-4">
          {invoicePdf ? <Link
            href={invoicePdf}
            target="_blank"
            className="flex items-center justify-start rounded-full border px-4 py-2.5 focus:outline-none"
          >
            <PiEyeBold className="mx-2 h-4 w-6 text-gray-500" />
            Latest Invoice
          </Link> : '-'}
        </div>
      ),
    },
  ];
