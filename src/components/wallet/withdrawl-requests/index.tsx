import PageHeader from '@/components/page-header';
import { metaObject } from '@/config/site.config';
import { adminRoutes } from '@/config/routes';
import WithdrawlRequestsStats from './requests-stats';
import FileListTable from './file-list/table';

type Props = {
  params: { id: string };
  searchParams: { [key: string]: string | undefined };
};

export const metadata = {
  ...metaObject('Withdrawl Requests'),
};

export default function WithdrawlRequestComponent() {
  

  const pageHeader = {
    title: 'Withdrawl Requests',
    breadcrumb: [
      {
        href: adminRoutes.dashboard,
        name: 'Dashboard',
      },
      {
        name: 'All Withdrawl Requests',
      },
    ],
  };

  return (
    <>
      <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb} />
      <WithdrawlRequestsStats className="mb-6 @5xl:mb-8 @7xl:mb-11" />
      <FileListTable />
    </>
  );
}
