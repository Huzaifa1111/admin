'use client';

import OrderView from './order-view';
import { adminRoutes } from '@/config/routes';
import PageHeader from '@/components/page-header';
import { useViewOrderByIdQuery } from '@/services/orders';

export default function OrderDetailsPage({ params }: any) {
  const pageHeader = {
    title: `Order #${params?.id}`,
    breadcrumb: [
      {
        href: adminRoutes?.dashboard,
        name: 'Dashboard',
      },
      {
        href: adminRoutes?.orders,
        name: 'Orders List',
      },
      {
        name: params?.id,
      },
    ],
  };

  const { data } = useViewOrderByIdQuery({ orderId: params?.id });

  return (
    <>
      <PageHeader
        title={pageHeader?.title}
        breadcrumb={pageHeader?.breadcrumb}
      />
      <OrderView orderData={data?.data} />
    </>
  );
}
