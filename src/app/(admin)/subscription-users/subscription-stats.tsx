'use client';

import cn from '@/utils/class-names';
import SimpleBar from '@/components/ui/simplebar';
import { MdAccessible, MdPendingActions, MdSubscriptions } from 'react-icons/md';
import { FcExpired, FcProcess } from "react-icons/fc";
import { TbShoppingCartDown, } from "react-icons/tb";
import { DEFAULT_PRESET_COLORS } from '@/config/color-presets';

import { useGetSubscriptionUsersCountQuery } from '@/services/subscription-plans';
import { FaRegistered } from 'react-icons/fa';
import UserPlusIcon from '@/assests/svgs/icons/user-plus';
import { LuActivitySquare } from 'react-icons/lu';
import { AiFillCustomerService } from 'react-icons/ai';

type StatType = {
  id: number;
  count: number | string;
  icon: React.ReactNode;
  label: string;
};
interface IndexProps {
  className?: string;
}

export default function SubscriptionStats({ className }: IndexProps) {
  const { data, isLoading } = useGetSubscriptionUsersCountQuery({});

  const { totalCount, activeCount, expiredCount } = data?.data || []

  const itemList = [
    {
      id: 0,
      count: totalCount || 0,
      icon: <UserPlusIcon color={DEFAULT_PRESET_COLORS?.default} />,
      label: 'Total Subscribed Users',
    },
    {
      id: 1,
      count: activeCount || 0,
      icon: <FcProcess color='#ca8a04' />,
      label: 'Active Subscriptions',
    },
    {
      id: 2,
      count: expiredCount || 0,
      icon: <FcExpired />,
      label: 'Expired Subscriptions',
    },

  ];
  return (
    <SimpleBar>
      <div className="grid grid-flow-col gap-5">
        {itemList?.map((item: any) => <SubscriptionUsersStat key={item.id} {...item} />)}
      </div>
    </SimpleBar>
  );
}

export function SubscriptionUsersStat({ count, icon, label }: StatType) {
  return (
    <div
      className={cn(
        'grid w-full grid-cols-[56px_1fr] items-start gap-4 rounded-lg border border-gray-300 px-6 py-6 3xl:w-auto'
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
