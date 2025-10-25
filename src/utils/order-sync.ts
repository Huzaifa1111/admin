export interface OrderStatusHistory {
  status: string;
  updatedAt: string;
  order: number;
}

export interface DeliveryStatusHistory {
  status: string;
  updatedAt: string;
  order: number;
}

export interface SyncedOrder {
  id: string;
  orderNumber: string;
  status: string;
  deliveryStatus: string;
  orderStatusHistory: OrderStatusHistory[];
  deliveryStatusHistory: DeliveryStatusHistory[];
  createdAt: string;
  updatedAt: string;
  isSynced: boolean;
  sellerInfo: any;
  customerInfo: any;
  totalItems: number;
  paymentMethod: string;
  totalOrderAmount: string;
  totalCustomerAmount: string;
  currency: string;
}

// Type guard to check if an object is a SyncedOrder
const isSyncedOrder = (obj: any): obj is SyncedOrder => {
  return (
    typeof obj === 'object' &&
    obj !== null &&
    typeof obj.id === 'string' &&
    typeof obj.orderNumber === 'string' &&
    typeof obj.status === 'string' &&
    typeof obj.deliveryStatus === 'string' &&
    Array.isArray(obj.orderStatusHistory) &&
    Array.isArray(obj.deliveryStatusHistory) &&
    typeof obj.createdAt === 'string' &&
    typeof obj.updatedAt === 'string' &&
    typeof obj.isSynced === 'boolean'
  );
};

// Type guard to check if an array contains only SyncedOrder objects
const isSyncedOrderArray = (arr: any): arr is SyncedOrder[] => {
  return Array.isArray(arr) && arr.every(isSyncedOrder);
};

// Sync orders from seller to localStorage
export const syncOrdersToLocalStorage = (orders: any[]) => {
  if (typeof window === 'undefined') return;
  
  const existingOrders = getSyncedOrders();
  const newOrders = orders.filter(order => 
    !existingOrders.find((existing: SyncedOrder) => existing.orderNumber === order.orderNumber)
  );
  
  const syncedOrders: SyncedOrder[] = newOrders.map(order => ({
    id: order.id || order._id || `local-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    orderNumber: order.orderNumber,
    status: order.status || 'pending',
    deliveryStatus: order.deliveryStatus || '-',
    orderStatusHistory: order.orderStatusHistory || [{
      status: 'pending',
      updatedAt: new Date().toISOString(),
      order: 1
    }],
    deliveryStatusHistory: order.deliveryStatusHistory || [{
      status: '-',
      updatedAt: new Date().toISOString(),
      order: 1
    }],
    createdAt: order.createdAt || order.created || new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    isSynced: true,
    sellerInfo: order.sellerInfo,
    customerInfo: order.sellerCustomer || order.customerInfo,
    totalItems: order.totalItems || 1,
    paymentMethod: order.paymentMethod || 'credit_card',
    totalOrderAmount: order.totalOrderAmount || '0 USD',
    totalCustomerAmount: order.totalCustomerAmount || '0 USD',
    currency: order.currency || 'USD'
  }));
  
  if (newOrders.length > 0) {
    const allOrders = [...existingOrders, ...syncedOrders];
    localStorage.setItem('synced_orders', JSON.stringify(allOrders));
    console.log(`Synced ${newOrders.length} new orders to localStorage`);
  }
  
  return syncedOrders;
};

// Get all synced orders from localStorage
export const getSyncedOrders = (): SyncedOrder[] => {
  if (typeof window === 'undefined') return [];
  try {
    const orders = localStorage.getItem('synced_orders');
    if (!orders) return [];
    
    const parsedOrders = JSON.parse(orders);
    
    // Validate the parsed data is an array of SyncedOrder objects
    if (isSyncedOrderArray(parsedOrders)) {
      return parsedOrders;
    } else {
      console.error('Invalid data format in localStorage for synced_orders');
      // Clear invalid data
      localStorage.removeItem('synced_orders');
      return [];
    }
  } catch (error) {
    console.error('Error reading synced orders from localStorage:', error);
    // Clear corrupted data
    localStorage.removeItem('synced_orders');
    return [];
  }
};

// Update order status in localStorage
export const updateOrderStatus = (orderNumber: string, status: string, deliveryStatus: string) => {
  const orders = getSyncedOrders();
  const updatedOrders = orders.map(order => {
    if (order.orderNumber === orderNumber) {
      const updatedAt = new Date().toISOString();
      
      const newOrderStatus: OrderStatusHistory = {
        status,
        updatedAt,
        order: order.orderStatusHistory.length + 1
      };
      
      const newDeliveryStatus: DeliveryStatusHistory = {
        status: deliveryStatus,
        updatedAt,
        order: order.deliveryStatusHistory.length + 1
      };
      
      return {
        ...order,
        status,
        deliveryStatus,
        orderStatusHistory: [...order.orderStatusHistory, newOrderStatus],
        deliveryStatusHistory: [...order.deliveryStatusHistory, newDeliveryStatus],
        updatedAt
      };
    }
    return order;
  });
  
  localStorage.setItem('synced_orders', JSON.stringify(updatedOrders));
  return updatedOrders.find(order => order.orderNumber === orderNumber);
};

// Get order by order number from localStorage
export const getOrderByNumber = (orderNumber: string): SyncedOrder | null => {
  const orders = getSyncedOrders();
  return orders.find(order => order.orderNumber === orderNumber) || null;
};

// Clear all synced orders (for testing)
export const clearSyncedOrders = () => {
  if (typeof window === 'undefined') return;
  localStorage.removeItem('synced_orders');
};