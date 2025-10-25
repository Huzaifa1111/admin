'use client';

import { useCallback, useMemo, useState, useEffect } from 'react';
import { getColumns } from './columns';
import ControlledTable from '@/components/controlled-table';
import { useColumn } from '@/hooks/use-column';
import { useTable } from '@/hooks/use-table';
import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import dynamic from 'next/dynamic';
import {
  handleOrderDataFormate,
  handleResetParams,
} from './filter-methods';
import FilterDrawerView from './header/drawer-view';
import { useGetOrdersQuery } from '@/services/orders';
import { getSyncedOrders, updateOrderStatus } from '@/utils/order-sync';

const TableFooter = dynamic(() => import('@/components/controlled-table/table-footer'), {
  ssr: false,
});

export default function OrdersTable() {
  const [pageSize, setPageSize] = useState(10);
  const [page, setPage] = useState(1);
  const [searchKeyword, setSearchKeyword] = useState('');
  const [filters, setFilters] = useState<any>({});
  const [localOrders, setLocalOrders] = useState<any[]>([]);

  // Load synced orders from localStorage on component mount - IMPROVED VERSION
  useEffect(() => {
    const loadSyncedOrders = () => {
      console.log('🔄 Admin: Loading synced orders...');
      const orders = getSyncedOrders();
      console.log('📥 Admin: Loaded', orders.length, 'orders from localStorage');
      console.log('📥 Admin: Order numbers:', orders.map((order: any) => order.orderNumber));
      setLocalOrders(orders);
    };
    
    // Load immediately
    loadSyncedOrders();
    
    // Listen for storage changes
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'synced_orders') {
        console.log('🔔 Admin: Storage changed! Reloading orders...');
        setTimeout(loadSyncedOrders, 100); // Small delay to ensure data is saved
      }
    };
    
    window.addEventListener('storage', handleStorageChange);
    
    // Poll every second for changes (fallback)
    const interval = setInterval(loadSyncedOrders, 1000);
    
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      clearInterval(interval);
    };
  }, []);

  const handleSearch = (value: string) => {
    setQueryParams((prev) => ({ ...prev, searchKeyword: value }));
    setSearchKeyword(value);
  };

  const [queryParams, setQueryParams] = useState({
    searchKeyword,
    limit: pageSize,
    page,
  });

  const { data, isLoading }: any = useGetOrdersQuery(queryParams);

  // Handle status updates from admin
  const handleStatusUpdate = useCallback((orderId: string, status: string, deliveryStatus: string) => {
    console.log('🔔 Admin: Updating order status:', { orderId, status, deliveryStatus });
    
    // Find order by ID in both API data and local storage
    let order = data?.data?.data?.find((o: any) => o._id === orderId);
    
    if (!order) {
      // Look in local storage
      order = getSyncedOrders().find((o: any) => o.id === orderId);
    }
    
    if (order) {
      console.log('🔔 Admin: Found order to update:', order.orderNumber);
      // Update in localStorage
      const updatedOrder = updateOrderStatus(order.orderNumber, status, deliveryStatus);
      if (updatedOrder) {
        console.log('✅ Admin: Successfully updated order status');
        // Refresh local orders
        setLocalOrders(getSyncedOrders());
      }
    } else {
      console.log('❌ Admin: Could not find order with ID:', orderId);
    }
  }, [data]);

  const handleApplyFilter = () => {
    setQueryParams((prev) => ({
      ...prev,
      ...filters,
    }));
  };

  const handleResetFilter = () => {
    setFilters({});
    setQueryParams((prev: any) => ({ ...handleResetParams(prev) }));
  };

  // Combine API orders with synced orders from localStorage
  const ordersData = useMemo(() => {
    const apiOrders = data?.data?.data?.map?.((order: any) => 
      handleOrderDataFormate({
        ...order,
        isSynced: false
      })
    ) || [];

    // Format local storage orders to match the table structure
    const syncedOrders = localOrders.map((order: any) => {
      const formattedOrder = handleOrderDataFormate({
        _id: order.id,
        orderNumber: order.orderNumber,
        createdAt: order.createdAt,
        status: order.status,
        deliveryStatus: order.deliveryStatus,
        orderStatusHistory: order.orderStatusHistory,
        deliveryStatusHistory: order.deliveryStatusHistory,
        sellerInfo: order.sellerInfo || { 
          firstName: 'Synced', 
          lastName: 'Order', 
          profileAvatar: '', 
          store: { name: 'Synced Store', link: '#' } 
        },
        customerInfo: order.customerInfo || { 
          consigneeName: 'Synced Customer', 
          profileAvatar: '', 
          consigneeCountry: { name: 'N/A' } 
        },
        totalItems: order.totalItems || 1,
        paymentMethod: order.paymentMethod || 'credit_card',
        totalOrderAmount: order.totalOrderAmount || 0,
        totalCustomerAmount: order.totalCustomerAmount || 0,
        currency: order.currency || 'USD'
      });
      
      return {
        ...formattedOrder,
        isSynced: true
      };
    });

    console.log('🔔 Admin: Combined orders - API:', apiOrders.length, 'Synced:', syncedOrders.length);
    
    return [...apiOrders, ...syncedOrders];
  }, [data, localOrders]);

  const {
    selectedRowKeys,
    handleRowSelect,
    handleSelectAll,
    setSelectedRowKeys,
  } = useTable(ordersData, pageSize);

  const columns = useMemo(
    () =>
      getColumns({
        data: ordersData,
        checkedItems: selectedRowKeys,
        onChecked: handleRowSelect,
        handleSelectAll,
        onStatusUpdate: handleStatusUpdate,
      }),
    [selectedRowKeys, handleRowSelect, handleSelectAll, ordersData, handleStatusUpdate]
  );

  const { visibleColumns, checkedColumns, setCheckedColumns } =
    useColumn(columns);

  return (
    <div>
      {/* DEBUG BUTTONS - TEMPORARY */}
      <div className="mb-4 flex gap-2">
        <Button 
          size="sm" 
          onClick={() => {
            const orders = getSyncedOrders();
            console.log('🔄 Manual refresh - Orders found:', orders.length);
            console.log('🔄 Order details:', orders);
            setLocalOrders(orders);
          }}
        >
          Check Sync Status
        </Button>
        <Button 
          size="sm" 
          variant="outline"
          onClick={() => {
            // Force add demo order to localStorage
            const demoOrder = {
              id: 'demo-001',
              orderNumber: 'TRACK-001',
              status: 'pending',
              deliveryStatus: '-',
              orderStatusHistory: [{
                status: 'pending',
                updatedAt: new Date().toISOString(),
                order: 1
              }],
              deliveryStatusHistory: [{
                status: '-',
                updatedAt: new Date().toISOString(),
                order: 1
              }],
              createdAt: new Date().toISOString(),
              updatedAt: new Date().toISOString(),
              isSynced: true,
              sellerInfo: { firstName: 'Demo', lastName: 'Seller' },
              customerInfo: { consigneeName: 'John Doe' },
              totalItems: 3,
              paymentMethod: 'credit_card',
              totalOrderAmount: '299.99 USD',
              totalCustomerAmount: '299.99 USD',
              currency: 'USD'
            };
            
            localStorage.setItem('synced_orders', JSON.stringify([demoOrder]));
            console.log('✅ Manually added demo order to localStorage');
            setLocalOrders([demoOrder]);
          }}
        >
          Add Demo Order Manually
        </Button>
      </div>

      {/* Sync Status Indicator */}
      {localOrders.length > 0 ? (
        <div className="mb-4 rounded-lg bg-green-50 p-3">
          <Text className="text-green-700 text-sm">
            ✅ {localOrders.length} order(s) synced from seller dashboard
          </Text>
          <Text className="text-green-600 text-xs mt-1">
            Order numbers: {localOrders.map((order: any) => order.orderNumber).join(', ')}
          </Text>
        </div>
      ) : (
        <div className="mb-4 rounded-lg bg-yellow-50 p-3">
          <Text className="text-yellow-700 text-sm">
            ⚠️ No orders synced from seller yet. Visit seller dashboard first.
          </Text>
          <Text className="text-yellow-600 text-xs mt-1">
            Demo order: <strong>TRACK-001</strong> should appear after visiting seller orders page.
          </Text>
        </div>
      )}

      <ControlledTable
        variant="modern"
        isLoading={isLoading}
        showLoadingText={true}
        data={ordersData}
        // @ts-ignore
        columns={visibleColumns}
        paginatorOptions={{
          pageSize,
          setPageSize,
          total: (data?.data?.totalCount || 0) + localOrders.length,
          current: page,
          onChange: (page: number) => {
            setPage(page);
            setQueryParams({ ...queryParams, page: page });
          },
        }}
        filterElement={
          <FilterDrawerView
            selectedOption={filters}
            setSelectedOption={setFilters}
          />
        }
        filterOptions={{
          handleApplyFilter,
          handleResetFilter,
          searchTerm: searchKeyword,
          onSearchClear: () => {
            handleSearch('');
          },
          onSearchChange: (event) => {
            handleSearch(event?.target?.value);
          },
          hasSearched: !!searchKeyword?.length,
          columns,
          checkedColumns,
          setCheckedColumns,
        }}
        tableFooter={
          <TableFooter
            isAdmin={false}
            checkedItems={selectedRowKeys}
            handleDelete={(ids: string[]) => {
              setSelectedRowKeys([]);
            }}
          >
            <Button size="sm" className="dark:bg-gray-300 dark:text-gray-800">
              Delete {selectedRowKeys?.length}
              {selectedRowKeys?.length > 1 ? 'Orders' : 'Order'}
            </Button>
          </TableFooter>
        }
        className="overflow-hidden rounded-md border border-gray-200 text-sm shadow-sm [&_.rc-table-placeholder_.rc-table-expanded-row-fixed>div]:h-60 [&_.rc-table-placeholder_.rc-table-expanded-row-fixed>div]:justify-center [&_.rc-table-row:last-child_td.rc-table-cell]:border-b-0 [&_thead.rc-table-thead]:border-t-0"
      />
    </div>
  );
}