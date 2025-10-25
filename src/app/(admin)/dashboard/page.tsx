import { metaObject } from '@/config/site.config';
import Dashboard from '@/components/dashboard';

export const metadata = {
  ...metaObject('Dashboard'),
};

export default function dashboard() {
  return (
    <>
      <Dashboard />
    </>
  );
}
