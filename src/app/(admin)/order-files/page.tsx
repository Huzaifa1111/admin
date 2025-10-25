import PageHeader from '@/components/page-header';
import FileStats from './file-stats';
import { metaObject } from '@/config/site.config';
import PageLayout from './page-layout';
import { adminRoutes } from '@/config/routes';

type Props = {
  params: { id: string };
  searchParams: { [key: string]: string | undefined };
};

export const metadata = {
  ...metaObject('Uploaded Order Files'),
};

export default function FileListPage({ searchParams }: Props) {
  let layoutName: string = searchParams?.layout ?? '';
  layoutName = layoutName?.charAt(0).toUpperCase() + layoutName.slice(1);

  const pageHeader = {
    title: 'Order Files',
    breadcrumb: [
      {
        href: adminRoutes.dashboard,
        name: 'Dashboard',
      },
      {
        name: 'Uploaded Order Files',
      },
    ],
  };

  return (
    <>
      <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb} />
      <FileStats className="mb-6 @5xl:mb-8 @7xl:mb-11" />
      <PageLayout />
    </>
  );
}
