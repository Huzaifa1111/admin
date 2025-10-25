import { adminRoutes } from '@/config/routes';
import { metaObject } from '@/config/site.config';
import VariationsTable from './list/table';
import PageHeader from '@/components/page-header';
import UpsertVariations from './upsert-variations';

export const metadata = {
  ...metaObject('Variations'),
};

const pageHeader = {
  title: 'Variations',
  breadcrumb: [
    {
      href: adminRoutes.dashboard,
      name: 'Dashboard',
    },
    {
      name: 'Variations List',
    },
  ],
};

export default function VariationsPage() {
  return (
    <>
      <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb}>
        <UpsertVariations />
      </PageHeader>
      <VariationsTable />
    </>
  );
}
