import { adminRoutes } from '@/config/routes';
import PageHeader from '@/components/page-header';
import ProfileSettingsNav from './navigation';

const pageHeader = {
  title: 'Account Settings',
  breadcrumb: [
    {
      href: adminRoutes.dashboard,
      name: 'Home',
    },
    {
      name: 'Account Settings',
    },
  ],
};

export default function ProfileSettingsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb} />
      <ProfileSettingsNav />
      {children}
    </>
  );
}
