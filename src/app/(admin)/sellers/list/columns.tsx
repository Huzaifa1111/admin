import { HeaderCell } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import DateCell from '@/components/ui/date-cell';
import AvatarCard from '@/components/ui/avatar-card';
import { Tooltip } from '@/components/ui/tooltip';
import Link from 'next/link';
import { ActionIcon } from '@/components/ui/action-icon';
import { adminRoutes } from '@/config/routes';
import EyeIcon from '@/assests/svgs/icons/eye';
import DeletePopover from '@/components/delete-popover';
import { Checkbox } from '@/components/ui/checkbox';

type Columns = {
  UpdateSeller: any;
  data: any[];
  sortConfig?: any;
  handleSelectAll: any;
  checkedItems: string[];
  onDeleteItem: (id: string) => void;
  onHeaderCellClick: (value: string) => void;
  onChecked?: (id: string) => void;
};

const statusColors: any = {
  pending: 'warning',
  'otp verified': 'success',
  verified: 'success',
  rejected: 'danger',
};
export const getColumns = ({
  UpdateSeller,
  data,
  onDeleteItem,
  onHeaderCellClick,
  checkedItems,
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
    onHeaderCell: () => onHeaderCellClick('date'),
    dataIndex: 'date',
    key: 'date',
    width: 250,
    render: (value: Date) => <DateCell date={value} />,
  },
  {
    title: <HeaderCell title="Seller" />,
    onHeaderCell: () => onHeaderCellClick('seller'),
    dataIndex: 'seller',
    key: 'seller',
    width: 400,
    render: ({ firstName, lastName, avatar }: any, row: any) => (
      <Link
        href={adminRoutes?.sellers?.profile(row?.id)}
        className="duration-200 hover:text-gray-900 hover:underline"
      >
        <AvatarCard src={avatar} name={`${firstName} ${lastName}`} />
      </Link>
    ),
  },
  {
    title: <HeaderCell title="Email" />,
    onHeaderCell: () => onHeaderCellClick('email'),
    dataIndex: 'email',
    key: 'email',
    width: 250,
    render: (email: string) => email,
  },
  {
    title: <HeaderCell title="Country" />,
    onHeaderCell: () => onHeaderCellClick('country'),
    dataIndex: 'country',
    key: 'country',
    width: 250,
    render: (country: any) => country?.name,
  },
  {
    title: <HeaderCell title="Verification" />,
    onHeaderCell: () => onHeaderCellClick('isVerified'),
    dataIndex: 'isVerified',
    key: 'isVerified',
    width: 300,
    render: (isVerified: string) => {
      return (
        <div className="flex items-center gap-1.5 capitalize">
          <Badge
            renderAsDot
            color={isVerified === 'Blocked' ? 'danger' : 'success'}
          />
          {isVerified}
        </div>
      );
    },
  },
  {
    title: <HeaderCell title="Store Status" />,
    onHeaderCell: () => onHeaderCellClick('storeStatus'),
    dataIndex: 'storeStatus',
    key: 'storeStatus',
    width: 300,
    render: (storeStatus: string) => {
      return (
        <div className="flex items-center gap-1.5 capitalize">
          <Badge renderAsDot color={statusColors?.[storeStatus] ?? 'info'} />
          {storeStatus}
        </div>
      );
    },
  },
  {
    // Need to avoid this issue -> <td> elements in a large <table> do not have table headers.
    title: <HeaderCell title="Actions" className="opacity-0" />,
    dataIndex: 'action',
    key: 'action',
    width: 120,
    render: (_: string, row: any) => (
      <div className="flex items-center justify-end gap-3 pe-4">
        <Tooltip
          size="sm"
          content={() => 'Edit Seller'}
          placement="top"
          color="invert"
        >
          <UpdateSeller data={row} />
        </Tooltip>
        <Tooltip
          size="sm"
          content={() => 'View Seller'}
          placement="top"
          color="invert"
        >
          <Link href={adminRoutes?.sellers?.profile(row?.id)}>
            <ActionIcon size="sm" variant="outline" aria-label={'View Seller'}>
              <EyeIcon className="h-4 w-4" />
            </ActionIcon>
          </Link>
        </Tooltip>
        <DeletePopover
          title={`Delete the Seller`}
          description={`Are you sure you want to delete this #${row?.id} Seller?`}
          onDelete={() => onDeleteItem(row?.id)}
        />
      </div>
    ),
  },
];
