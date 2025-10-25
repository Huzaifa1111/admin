 
import TransactionHistoryTable from './transaction-history-table';
 

export default function SellerWalletComponent() {
  return (
    <div className="grid grid-cols-6 gap-6 @container">
      <TransactionHistoryTable className="col-span-full" />
    </div>
  );
}
