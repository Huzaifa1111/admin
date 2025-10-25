import { HeaderCell } from '@/components/ui/table';
import AvatarCard from '@/components/ui/avatar-card';
import { Tooltip } from '@/components/ui/tooltip';
import DateCell from '@/components/ui/date-cell';
import { Badge } from 'rizzui';
import { Checkbox } from '@/components/ui/checkbox';
import DeletePopover from '@/components/delete-popover';

type Columns = {
  UpsertCategory: any;
  data: any[];
  handleSelectAll: any;
  checkedItems: string[];
  onDeleteItem: (id: string) => void;
  onChecked?: (id: string) => void;
};

export const getColumns = ({
  UpsertCategory,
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
      width: 250,
      render: (value: Date) => <DateCell date={value} />,
    },
    {
      title: <HeaderCell title="Category" />,
      dataIndex: 'category',
      key: 'category',
      width: 300,
      render: (category: any) => (
        <AvatarCard
          src={category?.avatar ?? ''}
          name={category?.name ?? 'N/A'}
          avatarProps={{
            name: category?.name ?? 'N/A',
            size: 'lg',
            className: 'rounded-lg',
          }}
        />
      ),
    },
    {
      title: <HeaderCell title="slug" />,
      dataIndex: 'slug',
      key: 'slug',
      width: 300,
      render: (slug: string) => slug,
    },
    {
      title: <HeaderCell title="Sub Categories" />,
      dataIndex: 'subCategoriesLength',
      key: 'subCategoriesLength',
      width: 300,
      render: (subCategoriesLength: string) => subCategoriesLength,
    },
    {
      title: <HeaderCell title="Status" />,

      dataIndex: 'isActive',
      key: 'isActive',
      width: 300,
      render: (isActive: string) => {
        return (
          <div className="flex items-center gap-1.5 capitalize">
            <Badge renderAsDot color={isActive ? 'success' : 'danger'} />
            {isActive ? 'Active' : 'Inactive'}
          </div>
        );
      },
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
            content={() => 'Edit Seller'}
            placement="top"
            color="invert"
          >
            <UpsertCategory data={row} />
          </Tooltip>
          <DeletePopover
            title={`Delete the category`}
            description={`Are you sure you want to delete this #${row?.id} category?`}
            onDelete={() => onDeleteItem(row?.id)}
          />
        </div>
      ),
    },
  ];
