

import PageHeader from '@/components/page-header';
import { adminRoutes } from '@/config/routes';
import { metaObject } from '@/config/site.config';
import EditProductPage from './editpage';


export const metadata = {
  ...metaObject('Edit Product'),
};

const pageHeader = {
  title: 'Edit Product',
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
      name: 'Edit',
    },
  ],
};

export default function EditProductMainPage({ params }: { params: { slug: string } }) {
  return (
    <>
      <PageHeader
        title={pageHeader?.title}
        breadcrumb={pageHeader?.breadcrumb}
      />
      <EditProductPage params={params} />
    </>
  );
}
