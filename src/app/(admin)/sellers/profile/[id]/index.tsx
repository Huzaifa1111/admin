'use client';
import cn from '@/utils/class-names';
import UserInfo from './user-info';
import PersonalInformation from './personal-info';
import RecentOrderFiles from './recent-order-files';
import { useViewSellerByIdQuery } from '@/services/seller';

interface SellerProfileProps {
  id: string;
  className?: string;
}

export default function SellerProfile({
  id,
  className
}: SellerProfileProps) {

  const sellerData = useViewSellerByIdQuery(id);
  return (
    <div className={cn('@container', className)}>
      <figure className="relative -mx-6 flex h-[150px] items-end justify-end bg-gray-50  bg-gradient-to-r from-[#F8E1AF] to-[#F6CFCF] @5xl:h-[200px] 3xl:-mx-8 3xl:h-[250px] 4xl:-mx-10 4xl:h-[300px]">

      </figure>
      <UserInfo sellerData={sellerData?.data?.data} />

      <PersonalInformation
        sellerData={sellerData?.data?.data}
        isLoading={sellerData?.data?.isLoading}
      />
      <RecentOrderFiles
        orderFiles={sellerData?.data?.data?.orderFiles}
        isLoading={sellerData?.data?.isLoading}
      />
    </div>
  );
}
