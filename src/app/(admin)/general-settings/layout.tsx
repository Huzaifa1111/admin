import { adminRoutes } from '@/config/routes';
import PageHeader from '@/components/page-header';
 

const pageHeader = {
  title: 'General Settings',
  breadcrumb: [
    {
      href: adminRoutes.dashboard,
      name: 'Home',
    },
    {
      name: 'General Settings',
    },
  ],
};

export default function GeneralSettingsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb} />
      {children}
    </>
  );
}
