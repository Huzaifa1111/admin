'use client';

import { Button } from 'rizzui';

import {
  PiBank,
  PiCaretLeftBold,
  PiCaretRightBold,
  PiCube,
  PiCurrencyCircleDollar,
  PiFolder,
  PiMoneyLight,
  PiWallet,
} from 'react-icons/pi';
import TransactionCard, { TransactionType } from '@/components/cards/transaction-card';
import { useScrollableSlider } from '@/hooks/use-scrollable-slider';
import cn from '@/utils/class-names';
import MoneyInHand from '@/assests/svgs/icons/money-in-hand';
import { FcMoneyTransfer } from 'react-icons/fc';
import { useGetTransactionStatsQuery } from '@/services/wallet';
import { useSearchParams } from 'next/navigation';


type TransactionStatsTypes= {
  className?: string;
  sellerId?: any
};



export function StatGrid({statsData}: {statsData: any}) {
  return (
    <>
      { statsData && statsData?.map((stat: any, index: number) => {
        return (
          <TransactionCard
            key={'transaction-card-' + index}
            transaction={stat}
            className="min-w-[300px]"
          />
        );
      })}
    </>
  );
}

export default function TransactionsStats({ className, sellerId }: TransactionStatsTypes) {

 let query={}

 if(sellerId){
  query={sellerId}
 }
 
  const { data }: any = useGetTransactionStatsQuery(query);

  const defaultObj = {
    cancelledCreditAmount: 0,
    confirmedCreditAmount: 0,
    pendingCreditAmount: 0,
    totalDebitAmount: 0,
    unlockedAmount: 0
  }


  const { confirmedCreditAmount, pendingCreditAmount, totalDebitAmount, unlockedAmount } = data?.data && data?.data[0] || defaultObj

  
  
  const statsData: any[] = [

    {
      title: 'Pending Credit',
      amount: `${pendingCreditAmount} AED`,
      icon: MoneyInHand,
      iconWrapperFill: '#00CEC9',
    },
  
    {
      title: 'Confirmed Credit',
      amount: `${confirmedCreditAmount} AED`,
      icon: MoneyInHand,
      iconWrapperFill: '#00CEC9',
    },
  
    {
      title: 'Debit/Withdrawn',
      amount: `${totalDebitAmount} AED`,
      icon: FcMoneyTransfer,
      iconWrapperFill: '#0070F3',
    },
    {
      title: 'Unlocked Amount',
      amount: `${unlockedAmount} AED`,
      icon: PiWallet,
      iconWrapperFill: '#8A63D2',
    },
  
  ];


  const {
    sliderEl,
    sliderPrevBtn,
    sliderNextBtn,
    scrollToTheRight,
    scrollToTheLeft,
  } = useScrollableSlider();

  return (
    <div
      className={cn(
        'relative flex w-auto items-center overflow-hidden',
        className
      )}
    >
      <Button
        title="Prev"
        variant="text"
        ref={sliderPrevBtn}
        onClick={() => scrollToTheLeft()}
        className="!absolute -left-1 top-0 z-10 !h-full w-20 !justify-start rounded-none bg-gradient-to-r from-gray-0 via-gray-0/70 to-transparent px-0 ps-1 text-gray-500 hover:text-gray-900 dark:from-gray-50 dark:via-gray-50/70 3xl:hidden"
      >
        <PiCaretLeftBold className="h-5 w-5" />
      </Button>
      <div className="w-full overflow-hidden">
        <div
          ref={sliderEl}
          className="custom-scrollbar-x grid grid-flow-col gap-5 overflow-x-auto scroll-smooth 2xl:gap-6 "
        >
          <StatGrid statsData={statsData} />
        </div>
      </div>
      <Button
        title="Next"
        variant="text"
        ref={sliderNextBtn}
        onClick={() => scrollToTheRight()}
        className="dark: !absolute -right-2 top-0 z-10 !h-full w-20 !justify-end rounded-none bg-gradient-to-l from-gray-0 via-gray-0/70 to-transparent px-0 pe-2 text-gray-500 hover:text-gray-900 dark:from-gray-50 dark:via-gray-50/70 3xl:hidden "
      >
        <PiCaretRightBold className="h-5 w-5" />
      </Button>
    </div>
  );
}
