import { metaObject } from '@/config/site.config';
import PageHeader from '@/components/page-header';
import { adminRoutes } from '@/config/routes';
import CreateEditProduct from '../product/create-edit';

export const metadata = {
  ...metaObject('Create Product'),
};

const pageHeader = {
  title: 'Create Product',
  breadcrumb: [
    {
      href: adminRoutes?.dashboard,
      name: 'Dashboard',
    },
    {
      href: adminRoutes?.products,
      name: 'Products List',
    },
    {
      name: 'Create',
    },
  ],
};

export default function CreateProductPage() {
  return (
    <>
      <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb} />
      <CreateEditProduct />
    </>
  );
}
