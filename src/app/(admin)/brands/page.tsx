import PageHeader from '@/components/page-header';
import { adminRoutes } from '@/config/routes';
import { metaObject } from '@/config/site.config';
import UpsertBrand from './upsert-brand';
import BrandsTable from './list/table';

export const metadata = {
  ...metaObject('Brands'),
};

const pageHeader = {
  title: 'Brands',
  breadcrumb: [
    {
      href: adminRoutes.dashboard,
      name: 'Dashboard',
    },
    {
      name: 'Brands List',
    },
  ],
};

export default function BrandsPage() {
  return (
    <>
      <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb}>
        <UpsertBrand />
      </PageHeader>
      <BrandsTable />
    </>
  );
}
