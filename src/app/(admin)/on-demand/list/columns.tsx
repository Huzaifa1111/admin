import { HeaderCell } from '@/components/ui/table';
import { Tooltip } from '@/components/ui/tooltip';
import DateCell from '@/components/ui/date-cell';
import { Badge } from 'rizzui';
import { Text } from '@/components/ui/text';
import { Checkbox } from '@/components/ui/checkbox';
import AvatarCard from '@/components/ui/avatar-card';
import Link from 'next/link';
import DeletePopover from '@/components/delete-popover';
type Columns = {
  UpsertOnDemand: any;
  data: any[];
  handleSelectAll: any;
  checkedItems: string[];
  onDeleteItem: (id: string) => void;
  onChecked?: (id: string) => void;
};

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
    case 'accepted':
      return (
        <div className="flex items-center">
          <Badge color="success" renderAsDot />
          <Text className="ms-2 font-medium text-green-dark">Accepted</Text>
        </div>
      );
    case 'rejected':
      return (
        <div className="flex items-center">
          <Badge color="danger" renderAsDot />
          <Text className="ms-2 font-medium text-red-dark">Rejected</Text>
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

export const getColumns = ({
  UpsertOnDemand,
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
      title: <HeaderCell title="Date" />,
      dataIndex: 'date',
      key: 'date',
      width: 300,
      render: (value: Date) => <DateCell date={value} />,
    },
    {
      title: <HeaderCell title="customer" />,
      dataIndex: 'customer',
      key: 'customer',
      width: 400,
      render: (customer: any) => (
        <AvatarCard src={customer?.avatar} name={`${customer?.firstName} ${customer?.lastName}`} description={
          <a target='_blank' href={customer?.storeLink} className='capitalize'>
            {customer?.storeName}
          </a>
        }
          avatarProps={{
            name: customer?.name ?? 'N/A',
            size: 'lg',
            className: 'rounded-lg',
          }} />
      ),
    },
    {
      title: <HeaderCell title="title" />,
      dataIndex: 'title',
      key: 'title',
      width: 400,
      render: (title: string) => title,
    },

    {
      title: <HeaderCell title="Type" />,
      dataIndex: 'productType',
      key: 'productType',
      width: 300,
      render: (productType: string) => productType,
    },
    {
      title: <HeaderCell title="quantity" />,
      dataIndex: 'quantity',
      key: 'quantity',
      width: 300,
      render: (quantity: string) => quantity,
    },
    // {
    //   title: <HeaderCell title="slug" />,
    //   dataIndex: 'slug',
    //   key: 'slug',
    //   width: 300,
    //   render: (slug: string) => slug,
    // },
    // {
    //   title: <HeaderCell title="Reference Link" />,
    //   dataIndex: 'referrenceLink',
    //   key: 'referrenceLink',
    //   width: 300,
    //   render: (referrenceLink: string) => referrenceLink,
    // },
    {
      title: <HeaderCell title="Status" />,
      dataIndex: 'status',
      key: 'status',
      width: 300,
      render: (status: string) => getStatusBadge(status),
    },
    {
      // Need to avoid this issue -> <td> elements in a large <table> do not have table headers.
      title: <HeaderCell title="Actions" className="opacity-0" />,
      dataIndex: 'action',
      key: 'action',
      width: 80,
      render: (_: string, row: any) => (
        <div className="flex items-center justify-end gap-3 pe-4">
          <Tooltip
            size="sm"
            content={() => 'Edit On Demand Product Request'}
            placement="top"
            color="invert"
          >
            <UpsertOnDemand data={row} />
          </Tooltip>
          {row?.status?.toLowerCase?.() === "pending" &&
            <DeletePopover
              title={`Delete the On Demand`}
              description={`Are you sure you want to delete this #${row?.id} On Demand?`}
              onDelete={() => onDeleteItem(row?.id)}
            />
          }
        </div>
      ),
    },
  ];
