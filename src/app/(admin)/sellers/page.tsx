import { metaObject } from '@/config/site.config';
import SellersListPageHeader from './page-header';
import SellersListTable from './list/table';
import SellersStats from './sellers-stats';

export const metadata = {
  ...metaObject('Sellers'),
};

export default function SellersListPage() {
  return (
    <>
      <SellersListPageHeader />
      <div className="flex flex-col gap-10">
        <SellersStats />
        <SellersListTable />
      </div>
    </>
  );
}
