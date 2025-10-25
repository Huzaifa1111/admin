'use client';

import cn from '@/utils/class-names';
import ShipWithContainer from '@/assests/svgs/icons/ship-with-container';
import ShippingBox from '@/assests/svgs/icons/shipping-box';
import CargoPallet from '@/assests/svgs/icons/cargo-pallet';
import MoneyInHand from '@/assests/svgs/icons/money-in-hand';
import Containers from '@/assests/svgs/icons/containers';
import SimpleBar from '@/components/ui/simplebar';
import { useGetSellersStatsQuery } from '@/services/seller';
import UserAvatarIcon from '@/assests/svgs/icons/user-avatar';
import { MdAutoStories, MdClose, MdOutlineSentimentVerySatisfied, MdOutlineVerified, MdOutlineVerifiedUser, MdPending, MdPendingActions, MdVerifiedUser } from 'react-icons/md';
import { PiCrosshairSimple, PiWarning } from 'react-icons/pi';
import ShopIcon from '@/assests/svgs/icons/shop';
import { AiOutlineVerified } from 'react-icons/ai';
import { BsInfo } from 'react-icons/bs';
import { LuCross, LuUtensilsCrossed } from 'react-icons/lu';
import { RiCrossLine, RiShieldCrossFill } from 'react-icons/ri';
type StatType = {
  id: number;
  count: number | string;
  icon: React.ReactNode;
  label: string;
};
interface IndexProps {
  className?: string;
}

export default function SellersStats({ className }: IndexProps) {
  const { data } = useGetSellersStatsQuery({});
  const statsData: any = data?.data;
  const itemList = [
    {
      id: 1,
      count: statsData?.totalSellers ?? 0,
      icon: <UserAvatarIcon />,
      label: 'Total Registered',
    },
    {
      id: 2,
      count:
        statsData?.seller_tatus?.find((stats: any) => stats?.isVerified)
          ?.count ?? 0,
      icon: <MdOutlineVerified />,
      label: 'Verified Sellers',
    },
    {
      id: 3,
      count:
        statsData?.seller_tatus?.find((stats: any) => !stats?.isVerified)
          ?.count ?? 0,
      icon: <PiWarning />,
      label: 'Unverified Sellers',
    },
    {
      id: 4,
      count: statsData?.totalStores ?? 0,
      icon: <ShopIcon />,
      label: 'All Stores',
    },
    {
      id: 5,
      count:
        statsData?.store_status?.find(
          (stats: any) => stats?.storeStatus === 'otp_verified'
        )?.count ?? 0,
      icon: <MdOutlineVerifiedUser />,
      label: 'Verified Stores',
    },
    {
      id: 6,
      count:
        statsData?.store_status?.find(
          (stats: any) => !(stats?.storeStatus === 'otp_verified')
        )?.count ?? 0,
      icon: <MdClose />,
      label: 'Unverified Stores',
    },
  ];
  return (
    <SimpleBar>
      <div className="grid grid-flow-col gap-5">
        {itemList?.map((item: any) => <SellerStat key={item.id} {...item} />)}
      </div>
    </SimpleBar>
  );
}

export function SellerStat({ count, icon, label }: StatType) {
  return (
    <div
      className={cn(
        'grid w-72 grid-cols-[56px_1fr] items-start gap-4 rounded-lg border border-gray-300 px-6 py-6 3xl:w-auto'
      )}
    >
      <figure className="relative flex items-center justify-center rounded-full [&>svg]:h-12 [&>svg]:w-12">
        {icon}
      </figure>
      <div>
        <p className="text-2xl font-bold text-gray-900">{count}</p>
        <p className="mt-0.5 text-sm text-gray-500">{label}</p>
      </div>
    </div>
  );
}
