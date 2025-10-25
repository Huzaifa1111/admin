'use client';

import { useState, useEffect } from 'react';
import { Title, Text } from '@/components/ui/text';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { LoaderIcon } from 'react-hot-toast';
import { getOrderByNumber, getSyncedOrders } from '@/utils/order-sync';
import Link from 'next/link';
import { adminRoutes } from '@/config/routes';

export default function TrackOrderPage() {
  const [trackingNumber, setTrackingNumber] = useState('');
  const [order, setOrder] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [syncedOrdersCount, setSyncedOrdersCount] = useState(0);

  // Load synced orders count on component mount
  useEffect(() => {
    const orders = getSyncedOrders();
    setSyncedOrdersCount(orders.length);
  }, []);

  const handleTrackOrder = () => {
    if (!trackingNumber.trim()) {
      setError('Please enter an order number');
      return;
    }

    setIsLoading(true);
    setError('');
    setOrder(null);

    // Simulate API call delay
    setTimeout(() => {
      const foundOrder = getOrderByNumber(trackingNumber.toUpperCase());
      
      if (foundOrder) {
        setOrder(foundOrder);
      } else {
        setError('No order found with this tracking number');
      }
      setIsLoading(false);
    }, 500);
  };

  return (
    <div className="p-6">
      <Title as="h2" className="mb-6 text-2xl font-bold">
        Track Order
      </Title>

      {/* Sync Status */}
      {syncedOrdersCount > 0 && (
        <div className="mb-4 rounded-lg bg-green-50 p-3">
          <Text className="text-green-700 text-sm">
            📦 {syncedOrdersCount} order(s) available from seller dashboard
          </Text>
        </div>
      )}

      {/* Search Section */}
      <div className="mb-8 rounded-lg border border-gray-200 p-6">
        <Text className="mb-4 text-lg font-semibold">
          Enter Order Number to Track
        </Text>
        <div className="flex gap-4">
          <Input
            type="text"
            placeholder="Enter order number (e.g., TRACK-001)"
            value={trackingNumber}
            onChange={(e) => setTrackingNumber(e.target.value)}
            className="flex-1"
            onKeyPress={(e) => e.key === 'Enter' && handleTrackOrder()}
          />
          <Button 
            onClick={handleTrackOrder}
            isLoading={isLoading}
            disabled={isLoading}
          >
            Track Order
          </Button>
        </div>
        {error && (
          <Text className="mt-2 text-red-500">{error}</Text>
        )}
      </div>

      {/* Demo Order Hint */}
      <div className="mb-8 rounded-lg bg-blue-50 p-4">
        <Text className="text-blue-800">
          <strong>💡 How to test:</strong>
          <br />1. Go to seller dashboard and view orders
          <br />2. Orders will automatically sync to admin
          <br />3. Search for any order number here to track it
          <br />4. Try: <strong>TRACK-001</strong> (demo order)
        </Text>
      </div>

      {/* Results Section */}
      {isLoading && (
        <div className="flex justify-center py-8">
          <LoaderIcon className="h-8 w-8" />
        </div>
      )}

      {order && !isLoading && (
        <div className="rounded-lg border border-gray-200 p-6">
          <div className="mb-6 flex items-center justify-between">
            <Title as="h3" className="text-xl font-semibold">
              Order #{order.orderNumber}
            </Title>
            <div className="flex gap-2">
              <Link href={`/orders/list`}>
                <Button>Back to Orders</Button>
              </Link>
            </div>
          </div>

          {/* Order Status */}
          <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-lg bg-gray-50 p-4">
              <Text className="font-semibold">Order Status</Text>
              <Text className={`text-lg font-bold ${
                order.status === 'completed' ? 'text-green-600' :
                order.status === 'processing' ? 'text-blue-600' :
                order.status === 'pending' ? 'text-orange-600' :
                'text-red-600'
              }`}>
                {order.status?.charAt(0).toUpperCase() + order.status?.slice(1)}
              </Text>
            </div>
            <div className="rounded-lg bg-gray-50 p-4">
              <Text className="font-semibold">Delivery Status</Text>
              <Text className={`text-lg font-bold ${
                order.deliveryStatus === 'delivered' ? 'text-green-600' :
                order.deliveryStatus === 'on_delivery' ? 'text-blue-600' :
                order.deliveryStatus === 'rider_assigned' ? 'text-orange-600' :
                'text-gray-600'
              }`}>
                {order.deliveryStatus === '-' ? 'Not Assigned' : 
                 order.deliveryStatus?.charAt(0).toUpperCase() + order.deliveryStatus?.slice(1)}
              </Text>
            </div>
          </div>

          {/* Status History */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Order Status History */}
            {order.orderStatusHistory?.length > 0 && (
              <div>
                <Title as="h4" className="mb-4 text-lg font-semibold">
                  Order Status History
                </Title>
                <div className="space-y-3">
                  {order.orderStatusHistory
                    .sort((a: any, b: any) => b.order - a.order)
                    .map((status: any, index: number) => (
                    <div key={index} className="flex items-center justify-between rounded border p-3">
                      <Text className="font-medium">{status.status}</Text>
                      <Text className="text-sm text-gray-500">
                        {new Date(status.updatedAt).toLocaleDateString()} {' '}
                        {new Date(status.updatedAt).toLocaleTimeString()}
                      </Text>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Delivery Status History */}
            {order.deliveryStatusHistory?.length > 0 && (
              <div>
                <Title as="h4" className="mb-4 text-lg font-semibold">
                  Delivery Status History
                </Title>
                <div className="space-y-3">
                  {order.deliveryStatusHistory
                    .sort((a: any, b: any) => b.order - a.order)
                    .map((status: any, index: number) => (
                    <div key={index} className="flex items-center justify-between rounded border p-3">
                      <Text className="font-medium">
                        {status.status === '-' ? 'Not Assigned' : status.status}
                      </Text>
                      <Text className="text-sm text-gray-500">
                        {new Date(status.updatedAt).toLocaleDateString()} {' '}
                        {new Date(status.updatedAt).toLocaleTimeString()}
                      </Text>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {order.isSynced && (
            <div className="mt-4 rounded-lg bg-green-50 p-3">
              <Text className="text-green-700 text-sm">
                ✅ This order is synced from seller dashboard
              </Text>
            </div>
          )}
        </div>
      )}
    </div>
  );
}