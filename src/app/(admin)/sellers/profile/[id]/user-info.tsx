import Image from 'next/image';
import cn from '@/utils/class-names';
import { Title } from '@/components/ui/text';
import SimpleBar from '@/components/ui/simplebar';
import { stats } from './data';
import UpdateSeller from '../../edit-seller';
import { handleDataFormat } from '../../list/table';
import GetSellerVerificationCode from '../get-seller-verification-code';
import { MdVerifiedUser } from 'react-icons/md';

interface SidebarProps {
  sellerData: any;
  className?: string;
}

export default function UserInfo({ sellerData = {}, className }: SidebarProps) {
  return (
    <article className={cn('lg:px-0 lg:pb-0', className)}>
      <div className="grid items-end gap-4 @xl:grid-cols-[80px_1fr] @2xl:grid-cols-[128px_1fr] md:gap-6">
        <figure className="relative -mt-8 h-20 w-20 rounded-full border-4 border-white drop-shadow @2xl:-mt-12 @2xl:h-32 @2xl:w-32 @4xl:-mt-12 @7xl:-mt-14">
          <span
            style={{
              backgroundColor: sellerData?.isBlocked ? '#ff0000' : '#11A849',
            }}
            className={`absolute bottom-1.5 right-1.5 z-10 h-3 w-3 rounded-full border-2 border-white @2xl:bottom-2.5 @2xl:right-2.5 @3xl:h-4 @3xl:w-4 @4xl:bottom-2 @4xl:right-2`}
          />

          <Image
            src={sellerData?.profileAvatar ?? '/default-avatar.jpg'}
            alt={`${sellerData?.firstName ?? ''} ${sellerData?.lastName ?? ''}`}
            fill
            priority
            className="rounded-full bg-gray-100"
          />
        </figure>
        <div className="grid grid-cols-2 gap-1 md:gap-1">
          <article>
            <div className="flex items-center gap-2.5">
              <Title as="h3" className="text-lg xl:text-xl">
                {`${sellerData?.firstName ?? 'N/A'} ${sellerData?.lastName ?? ''
                  }`}
              </Title>
              {/* <Badge size="DEFAULT" className="gap-1.5"> */}

              <MdVerifiedUser
                className={`h-4 w-4  ${sellerData?.isVerified ? 'fill-[#11A849] ' : 'fill-[#000]'
                  }  `}
              />
              {/* </Badge> */}
            </div>
            <p>
              <a href={`mailto:${sellerData?.email}`}>{sellerData?.email}</a>
            </p>
          </article>
          <article className="flex flex-wrap items-center justify-end gap-3">
            <UpdateSeller
              data={handleDataFormat(sellerData)}
              btnTitle="Update Seller"
            />
            <GetSellerVerificationCode sellerId={sellerData?._id} />
          </article>
        </div>
      </div>

      <SimpleBar>
        <div className="mt-8 grid min-w-[1536px] grid-cols-5 gap-5 rounded-lg border border-gray-200 p-8 md:mt-12">
          {stats?.map?.((stat: any, index: number) => (
            <div key={index} className="flex items-center gap-3">
              <div className="flex items-center justify-center">
                <stat.icon className="h-10 w-10" />
              </div>
              <div className="">
                <span className="block text-base font-medium text-gray-900">
                  {stat?.value}
                </span>
                <span className="block">{stat?.label}</span>
              </div>
            </div>
          ))}
        </div>
      </SimpleBar>
    </article>
  );
}
