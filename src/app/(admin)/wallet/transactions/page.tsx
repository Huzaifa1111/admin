import { metaObject } from '@/config/site.config';
import TransactionsComponent from '@/components/wallet/transactions/[id]';

export const metadata = {
  ...metaObject('Wallet Transactions'),
};

export default function WalletTransactionsPage() {
  return (
    <>
      <TransactionsComponent />
    </>
  );
}