'use client';

 
import EyeIcon from '@/assests/svgs/icons/eye';
import MasterCardIcon from '@/assests/svgs/icons/mastercard';
import PencilIcon from '@/assests/svgs/icons/pencil';
import VisaIcon from '@/assests/svgs/icons/visa';
import DeletePopover from '@/components/delete-popover';
import AvatarCard from '@/components/ui/avatar-card';
import DateCell from '@/components/ui/date-cell';
import { HeaderCell } from '@/components/ui/table';
import { adminRoutes } from '@/config/routes';
import { StatusType } from '@/data/transaction-history';
import cn from '@/utils/class-names';
import Link from 'next/link';
import { Text, Checkbox, ActionIcon, Tooltip, Button } from 'rizzui';
 
 
const statusColorClassName = {
  Complete: 'text-green-dark before:bg-green-dark',
  Pending: 'before:bg-orange text-orange-dark',
  Canceled: 'text-red-dark before:bg-red-dark',
};

type Columns = {
  data: any[];
  sortConfig?: any;
  handleSelectAll: any;
  checkedItems: string[];
  onDeleteItem: (id: string) => void;
  onHeaderCellClick: (value: string) => void;
  onChecked?: (id: string) => void;
  isAdmin: boolean
};

export const getColumns = ({
  handleSelectAll,
  sortConfig,
  onDeleteItem,
  onHeaderCellClick,
  data,
  checkedItems,
  onChecked,
  isAdmin
}: Columns) => [
  {
    title: (
      <div className="ps-3.5">
        <Checkbox
          title={'Select All'}
          onChange={handleSelectAll}
          checked={checkedItems.length === data.length}
          className="cursor-pointer"
        />
      </div>
    ),
    dataIndex: 'checked',
    key: 'checked',
    width: 30,
    render: (_: any, row: any) => (
      <div className="inline-flex ps-3.5">
        <Checkbox
          aria-label={'ID'}
          className="cursor-pointer"
          checked={checkedItems.includes(row.id)}
          {...(onChecked && { onChange: () => onChecked(row.id) })}
        />
      </div>
    ),
  },
  
  {
    title: <HeaderCell title="Seller" />,
    onHeaderCell: () => onHeaderCellClick('user.name'),
    dataIndex: 'user',
    key: 'user',
    width: 350,
    render: (_: string, row: any) => (
      <AvatarCard src={row.profile} name={row.userFirstName + ""+ row.userLastName} description={row.userEmail} />
    ),
  },


  {
    title: (
      <HeaderCell
        title="Total Confirmed Credit"
        sortable
        ascending={
          sortConfig?.direction === 'asc' && sortConfig?.key === 'totalConfirmedCredit'
        }
      />
    ),
    dataIndex: 'totalConfirmedCredit',
    key: 'totalConfirmedCredit',
    onHeaderCell: () => onHeaderCellClick('totalConfirmedCredit'),
    width: 200,
    render: (totalConfirmedCredit: number) => (
      
      <Text
          className={cn(
            'relative w-[90px] whitespace-nowrap ps-3 font-medium',
            statusColorClassName['Complete']
          )}
        >
          + {totalConfirmedCredit} AED
        </Text>
    ),
  },

   

  {
    title: (
      <HeaderCell
        title="Total Debit"
        sortable
        ascending={
          sortConfig?.direction === 'asc' && sortConfig?.key === 'totalDebit'
        }
      />
    ),
    dataIndex: 'totalDebit',
    key: 'totalDebit',
    onHeaderCell: () => onHeaderCellClick('totalDebit'),
    width: 200,
    render: (totalDebit: number) => (
      <Text
          className={cn(
            'relative w-[90px] whitespace-nowrap ps-3 font-medium',
            statusColorClassName['Pending']
          )}
        >
          - {totalDebit} AED
        </Text>
    ),
  },

   
  {
    title: (
      <HeaderCell
        title="Available Amount"
        sortable
        ascending={
          sortConfig?.direction === 'asc' && sortConfig?.key === 'availableAmount'
        }
      />
    ),
    dataIndex: 'availableAmount',
    key: 'availableAmount',
    onHeaderCell: () => onHeaderCellClick('availableAmount'),
    width: 200,
    render: (_:any, row:any) => (
      <Text
          className={cn(
            'relative w-[90px] whitespace-nowrap ps-3 font-medium',
            statusColorClassName['Complete']
          )}
        >
           {row.totalConfirmedCredit-row.totalDebit} AED
        </Text>
    ),
  },



  {
    // Need to avoid this issue -> <td> elements in a large <table> do not have table headers.
    title: <HeaderCell title="Actions" className="opacity-0" />,
    dataIndex: 'action',
    key: 'action',
    width: 300,
    render: (_: string, row: any) => (
      <div className="flex items-center justify-start gap-3 pe-3">
        
        <Button   className="w-full @lg:w-auto primary-btn" variant="outline">
          

          <EyeIcon className="h-4 w-4" /> 
           <Link className='mx-2'  href={{  pathname: adminRoutes.walletTransactions, query:  isAdmin ? { isAdmin: true,  sellerId: row.userId} :{isAdmin: false,  sellerId: row.userId} } } >
              View Transactions
           </Link>
      
            
          </Button>

        
         
      </div>
    ),
  },
];

function PaymentMethodCell({
  cardType,
  lastCardNo,
}: {
  cardType: string;
  lastCardNo: string;
}) {
  return (
    <span className="flex gap-3">
      {cardType === 'Mastercard' ? (
        <MasterCardIcon className="h-auto w-6" />
      ) : (
        <VisaIcon className="h-auto w-6" />
      )}
      <Text className="font-semibold text-gray-900">***{lastCardNo}</Text>
    </span>
  );
}
