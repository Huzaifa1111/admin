import { adminRoutes } from '@/config/routes';
import { metaObject } from '@/config/site.config';
import CategoryTable from './list/table';
import PageHeader from '@/components/page-header';
import UpsertCategory from './upsert-category';

export const metadata = {
  ...metaObject('Categories'),
};

const pageHeader = {
  title: 'Categories',
  breadcrumb: [
    {
      href: adminRoutes.dashboard,
      name: 'Dashboard',
    },
    {
      name: 'Categories List',
    },
  ],
};

export default function CategoriesPage() {
  return (
    <>
      <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb}>
        <UpsertCategory />
      </PageHeader>
      <CategoryTable />
    </>
  );
}
