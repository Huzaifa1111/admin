import { adminRoutes } from '@/config/routes';
import PageHeader from '@/components/page-header';
import { metaObject } from '@/config/site.config';
import ProductDetails from '../product/product-details';

export const metadata = {
  ...metaObject('Product Details'),
};

export default function ProductDetailsPage({ params }: any) {
  const pageHeader = {
    title: 'Product',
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
        name: params.slug,
      },
    ],
  };
  return (
    <>
      <PageHeader
        title={pageHeader?.title}
        breadcrumb={pageHeader?.breadcrumb}
      />
      <ProductDetails />
    </>
  );
}
