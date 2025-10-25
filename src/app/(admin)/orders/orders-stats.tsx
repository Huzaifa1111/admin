'use client';

import cn from '@/utils/class-names';
import SimpleBar from '@/components/ui/simplebar';
import { MdOutlineVerified, MdPending, MdPendingActions } from 'react-icons/md';
import { FcShipped, FcProcess } from "react-icons/fc";
import { FaTruckMoving, } from "react-icons/fa";
import { TbBasketCancel, TbShoppingCartDown, TbTruckDelivery, TbTruckReturn } from "react-icons/tb";
import { DEFAULT_PRESET_COLORS } from '@/config/color-presets';
import { useGetOrdersStatsQuery } from '@/services/orders';

import { LuBike } from 'react-icons/lu';

type StatType = {
  id: number;
  count: number | string;
  icon: React.ReactNode;
  label: string;
};
interface IndexProps {
  className?: string;
}

export default function OrdersStats({ className }: IndexProps) {
  const { data, isLoading } = useGetOrdersStatsQuery({});

  const statsData = data?.data?.orderStatusData || []
  const deliveryStatsData = data?.data?.deliveryStatusData || []


  // const statsData: any = null;
  const itemList = [
    {
      id: 0,
      count: statsData?.find((item: any) => item?._id == 'total')?.count || 0,
      icon: <TbShoppingCartDown color={DEFAULT_PRESET_COLORS?.default} />,
      label: 'Total Orders',
    },
    {
      id: 1,
      count: statsData?.find((item: any) => item?._id == 'pending')?.count || 0,
      icon: <MdPendingActions color='#ca8a04' />,
      label: 'Pending Orders',
    },
    {
      id: 2,
      count: statsData?.find((item: any) => item?._id == 'processing')?.count || 0,
      icon: <FcProcess />,
      label: 'Processing Orders',
    },
    {
      id: 3,
      count: statsData?.find((item: any) => item?._id == 'completed')?.count || 0,
      icon: <MdOutlineVerified color='green' />,
      label: 'Completed Orders',
    },
    {
      id: 4,
      count: statsData?.find((item: any) => item?._id == 'refunded')?.count || 0,
      icon: <TbTruckReturn color='#5eead4' />,
      label: 'Refunded Orders',
    },

    {
      id: 4,
      count: statsData?.find((item: any) => item?._id == 'cancelled')?.count || 0,
      icon: <TbBasketCancel color='#5eead4' />,
      label: 'Cancelled Orders',
    },

    {
      id: 5,
      count: deliveryStatsData?.find((item: any) => item?._id == '-')?.count || 0,
      icon: <MdPending color='#0d9488' />,
      label: 'Un Assigned Rider Orders',
    },
    {
      id: 6,
      count: deliveryStatsData?.find((item: any) => item?._id == 'rider_assigned')?.count || 0,
      icon: <LuBike />,
      label: 'Rider Assigned Orders',
    },

    {
      id: 7,
      count: deliveryStatsData?.find((item: any) => item?._id == 'on_delivery')?.count || 0,
      icon: <FaTruckMoving />,
      label: 'On Delivery Orders',
    },

    {
      id: 8,
      count: deliveryStatsData?.find((item: any) => item?._id == 'delivered')?.count || 0,
      icon: <FcShipped />,
      label: 'Delivered Orders',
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
