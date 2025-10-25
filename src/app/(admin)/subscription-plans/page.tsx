import PageHeader from '@/components/page-header';
import { Title } from '@/components/ui/text';
import { adminRoutes } from '@/config/routes';
import { metaObject } from '@/config/site.config';
import SubscriptionPlansTable from './list/table';

export const metadata = {
  ...metaObject('Subscription Plans'),
};

const pageHeader = {
  title: 'Subscription Plans',
  breadcrumb: [
    {
      href: adminRoutes.dashboard,
      name: 'Dashboard',
    },
    {
      name: 'Subscription Plans List',
    },
  ],
};

export default function SubscriptionPlansPage() {
  return (
    <>
      <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb}>
      </PageHeader>


      <div className="bg-red-300 mt-2 mb-4 rounded-md border border-[text-orange] px-2 py-2">
        <Title as="h5" className="text-orange">
          Note:
        </Title>
        <p className="pt-2 text-[black] text-[16px]">These plans are managed from stripe account.</p>
      </div>


      <SubscriptionPlansTable />
    </>
  );
}
