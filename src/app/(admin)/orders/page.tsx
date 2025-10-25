import { adminRoutes } from '@/config/routes';
import PageHeader from '@/components/page-header';
import { metaObject } from '@/config/site.config';
import OrdersStats from './orders-stats';
import OrdersListTable from './list/table';

export const metadata = {
  ...metaObject('Orders'),
};

const pageHeader = {
  title: 'Orders',
  breadcrumb: [
    {
      href: adminRoutes?.dashboard,
      name: 'Dashboard',
    },
    {
      name: 'Orders List',
    },
  ],
};

export default function OrdersPage() {
  return (
    <>
      <PageHeader
        title={pageHeader?.title}
        breadcrumb={pageHeader?.breadcrumb}
      />
      <div className="flex flex-col gap-10">
        <OrdersStats />
        <OrdersListTable />
      </div>
    </>
  );
}
