import PageHeader from '@/components/page-header';
import { adminRoutes } from '@/config/routes';
import { metaObject } from '@/config/site.config';
import SubscriptionUsersTable from './list/table';
import SubscriptionStats from './subscription-stats';

export const metadata = {
  ...metaObject('Subscription Users'),
};

const pageHeader = {
  title: 'Subscription Users',
  breadcrumb: [
    {
      href: adminRoutes?.dashboard,
      name: 'Dashboard',
    },
    {
      name: 'Subscription Users List',
    },
  ],
};

export default function SubscriptionUsersPage() {
  return (
    <>
      <PageHeader
        title={pageHeader?.title}
        breadcrumb={pageHeader?.breadcrumb}
      />
      <div className="flex flex-col gap-10">
        <SubscriptionStats />
        <SubscriptionUsersTable />
      </div>
    </>
  );
}
