import { adminRoutes } from '@/config/routes';
import PageHeader from '@/components/page-header';
import SellerProfile from './index';
import { useViewSellerByIdQuery } from '@/services/seller';
import { metaObject } from '@/config/site.config';


export const metadata = {
  ...metaObject('Seller Profile'),
};


const pageHeader = {
  title: 'Seller Profile',
  breadcrumb: [
    {
      href: adminRoutes?.dashboard,
      name: 'Dashboard',
    },
    {
      href: adminRoutes?.sellers?.sellers,
      name: 'Sellers',
    },
    {
      name: 'Profile',
    },
  ],
};



export default function SellerProfilePage({
  params: { id },
}: {
  params: { id: string };
}) {
  return (
    <>
      <PageHeader
        title={pageHeader?.title}
        breadcrumb={pageHeader?.breadcrumb}
      />
      <SellerProfile id={id} />
    </>
  );
}
