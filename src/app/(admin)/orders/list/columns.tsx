import { HeaderCell } from '@/components/ui/table';
import AvatarCard from '@/components/ui/avatar-card';
import { Tooltip } from '@/components/ui/tooltip';
import DateCell from '@/components/ui/date-cell';
import { Badge } from 'rizzui';
import { Text } from '@/components/ui/text';
import Link from 'next/link';
import { ActionIcon } from '@/components/ui/action-icon';
import EyeIcon from '@/assests/svgs/icons/eye';
import { adminRoutes } from '@/config/routes';
import { Checkbox } from '@/components/ui/checkbox';



type Columns = {
  data: any[];
  handleSelectAll: any;
  checkedItems: string[];
  onChecked?: (id: string) => void;
  onStatusUpdate?: (orderId: string, status: string, deliveryStatus: string) => void; // ADD THIS
};

// get status badge - UPDATED TO BE CLICKABLE
function getStatusBadge(status: string, order: any, onStatusUpdate?: any) {
  const statusOptions = [
    { value: 'pending', label: 'Pending', color: 'warning' },
    { value: 'processing', label: 'Processing', color: 'secondary' },
    { value: 'completed', label: 'Completed', color: 'success' },
    { value: 'cancelled', label: 'Cancelled', color: 'danger' },
    { value: 'refunded', label: 'Refunded', color: 'warning' },
  ];

  const currentStatus = statusOptions.find(opt => opt.value === status);
  
  const handleStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newStatus = e.target.value;
    if (onStatusUpdate && order.id) {
      // Determine delivery status based on order status
      let deliveryStatus = order.deliveryStatus || '-';
      if (newStatus === 'completed') {
        deliveryStatus = 'delivered';
      } else if (newStatus === 'processing') {
        deliveryStatus = 'rider_assigned';
      }
      
      onStatusUpdate(order.id, newStatus, deliveryStatus);
    }
  };

  return (
    <div className="flex items-center">
      <Badge color={currentStatus?.color as any} renderAsDot />
      <select
        value={status}
        onChange={handleStatusChange}
        className="ms-2 cursor-pointer border-none bg-transparent font-medium focus:outline-none focus:ring-0"
        style={{ 
          color: getStatusColor(status),
          appearance: 'menulist',
          background: 'transparent',
          border: 'none',
          cursor: 'pointer',
          minWidth: '120px'
        }}
      >
        {statusOptions.map(option => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}

// Helper function to get status color
function getStatusColor(status: string) {
  switch (status) {
    case 'pending':
      return '#f59e0b'; // orange-dark
    case 'processing':
      return '#f59e0b'; // orange-dark  
    case 'completed':
      return '#10b981'; // green-dark
    case 'cancelled':
      return '#ef4444'; // red-dark
    case 'refunded':
      return '#3b82f6'; // blue-dark
    default:
      return '#6b7280'; // gray-600
  }
}

// get delivery status badge - ADDED FOR DELIVERY STATUS
function getDeliveryStatusBadge(deliveryStatus: string, order: any, onStatusUpdate?: any) {
  const deliveryOptions = [
    { value: '-', label: 'Not Assigned', color: 'warning' },
    { value: 'rider_assigned', label: 'Rider Assigned', color: 'secondary' },
    { value: 'on_delivery', label: 'On Delivery', color: 'secondary' },
    { value: 'delivered', label: 'Delivered', color: 'success' },
  ];

  const currentStatus = deliveryOptions.find(opt => opt.value === deliveryStatus);
  
  const handleDeliveryStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newDeliveryStatus = e.target.value;
    if (onStatusUpdate && order.id) {
      onStatusUpdate(order.id, order.status, newDeliveryStatus);
    }
  };

  return (
    <div className="flex items-center">
      <Badge color={currentStatus?.color as any} renderAsDot />
      <select
        value={deliveryStatus || '-'}
        onChange={handleDeliveryStatusChange}
        className="ms-2 cursor-pointer border-none bg-transparent font-medium focus:outline-none focus:ring-0"
        style={{ 
          color: getDeliveryStatusColor(deliveryStatus),
          appearance: 'menulist',
          background: 'transparent',
          border: 'none',
          cursor: 'pointer',
          minWidth: '140px'
        }}
      >
        {deliveryOptions.map(option => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}

// Helper function to get delivery status color
function getDeliveryStatusColor(status: string) {
  switch (status) {
    case '-':
      return '#f59e0b'; // orange-dark
    case 'rider_assigned':
      return '#f59e0b'; // orange-dark
    case 'on_delivery':
      return '#f59e0b'; // orange-dark  
    case 'delivered':
      return '#10b981'; // green-dark
    default:
      return '#6b7280'; // gray-600
  }
}

export const getColumns = ({
  data,
  checkedItems,
  handleSelectAll,
  onChecked,
  onStatusUpdate, // ADD THIS PARAMETER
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
      title: <HeaderCell title="Order Number" />,
      dataIndex: 'orderNumber',
      key: 'orderNumber',
      width: 200,
      render: (orderNumber: string, row: any) => (
        <div className="flex flex-col">
          <Link href={adminRoutes?.orderDetails(row?.id)} className="hover:text-blue-600">
            {orderNumber}
          </Link>
          {row.isSynced && (
            <span className="text-xs text-green-600 font-medium">Synced from Seller</span>
          )}
        </div>
      )
    },
    {
      title: <HeaderCell title="Seller Info" />,
      dataIndex: 'sellerInfo',
      key: 'sellerInfo',
      width: 450,
      render: (sellerInfo: any) => (
        <AvatarCard
          src={sellerInfo?.avatar ?? ''}
          name={sellerInfo?.name ?? 'N/A'}
          description={sellerInfo?.storeName ? 
            <a href={sellerInfo?.storeLink ?? '#'} className="hover:text-blue-600">
              {`Store: ${sellerInfo?.storeName}`}
            </a> 
            : 'No store'
          }
        />
      ),
    },
    {
      title: <HeaderCell title="Seller Customer" />,
      dataIndex: 'sellerCustomer',
      key: 'sellerCustomer',
      width: 450,
      render: (sellerCustomer: any) => (
        <AvatarCard
          src={sellerCustomer?.avatar ?? ''}
          name={sellerCustomer?.name ?? 'N/A'}
          description={sellerCustomer?.description}
        />
      ),
    },
    {
      title: <HeaderCell title="Total Items" />,
      dataIndex: 'totalItems',
      key: 'totalItems',
      width: 200,
      render: (totalItems: string) => totalItems,
    },
    {
      title: <HeaderCell title="Payment Method" />,
      dataIndex: 'paymentMethod',
      key: 'paymentMethod',
      width: 200,
      render: (paymentMethod: string) => (paymentMethod?.toUpperCase() || 'N/A'),
    },
    {
      title: <HeaderCell title="Total Amount" />,
      dataIndex: 'totalCustomerAmount',
      key: 'totalCustomerAmount',
      width: 200,
      render: (totalCustomerAmount: any) => totalCustomerAmount,
    },
    {
      title: <HeaderCell title="Created" />,
      dataIndex: 'created',
      key: 'created',
      width: 200,
      render: (value: Date) => <DateCell date={value} />,
    },
    {
      title: <HeaderCell title="Order Status" />,
      dataIndex: 'status',
      key: 'status',
      width: 200,
      render: (value: string, row: any) => getStatusBadge(value, row, onStatusUpdate),
    },
    {
      title: <HeaderCell title="Delivery Status" />,
      dataIndex: 'deliveryStatus',
      key: 'deliveryStatus',
      width: 200,
      render: (value: string, row: any) => getDeliveryStatusBadge(value, row, onStatusUpdate),
    },
    {
      // Need to avoid this issue -> <td> elements in a large <table> do not have table headers.
      title: <HeaderCell title="Actions" className="opacity-0" />,
      dataIndex: 'action',
      key: 'action',
      width: 120,
      render: (_: string, row: any) => (
        <div className="flex items-center justify-end gap-3 pe-4" >
          <Tooltip
            size="sm"
            content={() => 'View Order'}
            placement="top"
            color="invert"
          >
            <Link href={adminRoutes?.orderDetails(row?.id)}>
              <ActionIcon size="sm" variant="outline" aria-label={'View Order'}>
                <EyeIcon className="h-4 w-4" />
              </ActionIcon>
            </Link>
          </Tooltip>
          <Tooltip
            size="sm"
            content={() => 'Track Order'}
            placement="top"
            color="invert"
          >
            <Link href={`/track-order?orderNumber=${row.orderNumber}`}>
              <ActionIcon size="sm" variant="outline" aria-label={'Track Order'}>
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </ActionIcon>
            </Link>
          </Tooltip>
        </div>
      ),
    },
  ];