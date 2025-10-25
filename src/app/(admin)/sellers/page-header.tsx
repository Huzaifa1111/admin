import { adminRoutes } from '@/config/routes';
import PageHeader from '@/components/page-header';

const pageHeader = {
  title: 'All Sellers',
  breadcrumb: [
    {
      href: adminRoutes?.dashboard,
      name: 'Dashboard',
    },
    {
      name: 'Sellers List',
    },
  ],
};

interface HeaderProps {
  className?: string;
}

export default function SellersListPageHeader({ className }: HeaderProps) {
  return (
    <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb} />
  );
}
