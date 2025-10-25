import { HeaderCell } from '@/components/ui/table';
import { Tooltip } from '@/components/ui/tooltip';
import DateCell from '@/components/ui/date-cell';
import { Badge } from 'rizzui';
import { Checkbox } from '@/components/ui/checkbox';
import { Title, Text } from '@/components/ui/text';
import { epochToHumanReadable } from '@/utils/epoc-date-converter';
type Columns = {
  data: any[];
  handleSelectAll: any;
  checkedItems: string[];
  onChecked?: (id: string) => void;
};

export const getColumns = ({
  data,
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
      title: <HeaderCell title="Created Date" />,
      dataIndex: 'date',
      key: 'date',
      width: 250,
      render: (value: Date) => (
        <Text className="mb-1 font-medium text-gray-700 text-gray-700">
          {epochToHumanReadable(value)}
        </Text>
      ),
    },
    {
      title: <HeaderCell title="title" />,
      dataIndex: 'title',
      key: 'title',
      width: 300,
      render: (title: string) => title,
    },
    {
      title: <HeaderCell title="price" />,
      dataIndex: 'price',
      key: 'price',
      width: 300,
      render: (price: string) => price + ' AED',
    },
    {
      title: <HeaderCell title="Description" />,
      dataIndex: 'description',
      key: 'description',
      width: 300,
      render: (description: string) => description,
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

  ];
