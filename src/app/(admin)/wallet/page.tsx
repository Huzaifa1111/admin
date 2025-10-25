import SellerWalletComponent from '@/components/wallet/sellers-wallet';
import { metaObject } from '@/config/site.config';
 

export const metadata = {
  ...metaObject('Sellers Wallet'),
};

export default function SellersWaleltPage() {
  return (
    <>
     <SellerWalletComponent />
    </>
  );
}