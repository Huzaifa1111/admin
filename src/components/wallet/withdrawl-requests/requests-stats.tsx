'use client';

import cn from '@/utils/class-names';
import { Button } from '@/components/ui/button';
import { Title, Text } from '@/components/ui/text';
import ImageIcon from '@/assests/svgs/icons/image-solid';
import { useScrollableSlider } from '@/hooks/use-scrollable-slider';
import {
  PiCaretLeftBold,
  PiCaretRightBold,
} from 'react-icons/pi';
import MetricCard from '@/components/cards/metric-card';
import CircleProgressBar from '@/components/charts/circle-progressbar';
import { MdCallToAction, MdCircle, MdClear, MdDirectionsRun, MdFileUpload, MdFileUploadOff, MdOutlineFormatListBulleted, MdOutlineIncompleteCircle, MdPendingActions, MdStopCircle } from 'react-icons/md';
import { HiOutlineCheckBadge } from 'react-icons/hi2';
import { useGetOrderFileStatsQuery } from '@/services/orderFiles';
import { IoMdReturnRight } from 'react-icons/io';
import { useGetWithdrawlReqsStatsQuery } from '@/services/wallet';

type FileStatsType = {
  className?: string;
};

// @md:grid-cols-2 @2xl:grid-cols-3 @3xl:grid-cols-4 @7xl:grid-cols-5
export default function WithdrawlRequestsStats({ className }: FileStatsType) {
  const {
    sliderEl,
    sliderPrevBtn,
    sliderNextBtn,
    scrollToTheRight,
    scrollToTheLeft,
  } = useScrollableSlider();

  const {data}= useGetWithdrawlReqsStatsQuery({})
 

  const {
    pendingCount, 
    processingCount ,
    completedCount,
    on_holdCount, 
    rejectedCount ,
    totalRequests, 
    }= data?.data || {pendingCount:0, 
      processingCount:0 ,
      completedCount:0,
      on_holdCount:0, 
      rejectedCount:0 ,
      totalRequests:0,}

 
  const handlePercentage = (count: number) => (count /  totalRequests) * 100;

  const filesStatData = [
    {
      id: 1,
      title: 'Total Requests',
      metric:  totalRequests,
      icon: <MdOutlineFormatListBulleted className="h-12 w-10" />,
      fill: '#4c5c75',
      percentage: handlePercentage( totalRequests),
    },
    {
      id: 2,
      title: 'Pending Requests',
      metric:  pendingCount,
      icon: <MdPendingActions className="h-10 w-10" />,
      fill: '#f3962d',
      percentage: handlePercentage( pendingCount),
    },
    {
      id: 3,
      title: 'In Process Requests',
      metric: processingCount,
      icon: <IoMdReturnRight  className="h-10 w-10 text-[#7928ca]" />,
      fill: '#7928ca',
      percentage: handlePercentage(processingCount),
    },
    {
      id: 4,
      title: 'Completed Requests',
      metric: completedCount,
      icon: <HiOutlineCheckBadge className="h-10 w-10 text-[#0d9488]" />,
      fill: '#0d9488',
      percentage: handlePercentage(completedCount),
    },
    {
      id: 5,
      title: 'On Hold',
      metric: on_holdCount,
      icon: <MdStopCircle className="h-10 w-10" />,
      fill: '#e11d48',
      percentage: handlePercentage(on_holdCount),
    },
    {
      id: 5,
      title: 'Rejected',
      metric: rejectedCount,
      icon: <MdClear className="h-10 w-10" />,
      fill: '#e11d48',
      percentage: handlePercentage(rejectedCount),
    },
  ];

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
        className="!absolute left-0 top-0 z-10 !h-full w-8 !justify-start rounded-none bg-gradient-to-r from-white via-white to-transparent px-0  text-gray-500 hover:text-black dark:from-gray-50/80 dark:via-gray-50/80 3xl:hidden"
      >
        <PiCaretLeftBold className="h-5 w-5" />
      </Button>
      <div className="w-full overflow-hidden">
        <div
          ref={sliderEl}
          className="custom-scrollbar-x grid grid-flow-col gap-5 overflow-x-auto scroll-smooth"
        >
          {filesStatData.map((stat: any) => {
            return (
              <MetricCard
                key={stat.id}
                title=""
                metric=""
                className="min-w-[292px] max-w-full flex-row-reverse"
              >
                <div className="flex items-center justify-start gap-5">
                  <div className="w-14">
                    <CircleProgressBar
                      percentage={stat.percentage}
                      size={80}
                      stroke="#D7E3FE"
                      strokeWidth={5}
                   
                      progressColor={stat.fill}
                      useParentResponsive={true}
                      label={stat.icon}
                      strokeClassName="dark:stroke-gray-300"
                    />
                  </div>
                  <div className="">
                    <Text className="mb-1 text-sm font-medium text-gray-500">
                      {stat.title}
                    </Text>
                    <Title
                      as="h4"
                      className="mb-1 text-xl font-semibold text-gray-900"
                    >
                      {stat.metric}
                      <span className="inline-block text-sm font-normal text-gray-500">
                        &nbsp;
                      </span>
                    </Title>
                  </div>
                </div>
              </MetricCard>
            );
          })}
        </div>
      </div>
      <Button
        title="Next"
        variant="text"
        ref={sliderNextBtn}
        onClick={() => scrollToTheRight()}
        className="!absolute right-0 top-0 z-10 !h-full w-8 !justify-end rounded-none bg-gradient-to-l from-white via-white to-transparent px-0  text-gray-500 hover:text-black dark:from-gray-50/80 dark:via-gray-50/80 3xl:hidden"
      >
        <PiCaretRightBold className="h-5 w-5" />
      </Button>
    </div>
  );
}
