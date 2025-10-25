import PageHeader from '@/components/page-header';
import { adminRoutes } from '@/config/routes';
import { metaObject } from '@/config/site.config';
import OnDemandsTable from './list/table';

export const metadata = {
  ...metaObject('OnDemand'),
};

const pageHeader = {
  title: 'On Demand Products Requests',
  breadcrumb: [
    {
      href: adminRoutes?.dashboard,
      name: 'Dashboard',
    },
    {
      name: 'On Demand Products Requests List',
    },
  ],
};

export default function OnDemandPage() {
  return (
    <>
      <PageHeader
        title={pageHeader?.title}
        breadcrumb={pageHeader?.breadcrumb}
      />
      <OnDemandsTable />
    </>
  );
}
