import OrderView from './single-order-view';
import { metaObject } from '@/config/site.config';

export const metadata = {
  ...metaObject('Order View'),
};

export default function OrderDetailsPage({ params }: any) {
  return <OrderView params={params} />;
}
