'use client';

import { PiDotsThreeOutlineVerticalFill, PiTrashSimple } from 'react-icons/pi';
import { ActionIcon } from '@/components/ui/action-icon';
import { Button } from '@/components/ui/button';
import { Popover } from '@/components/ui/popover';
import { Title } from '@/components/ui/text';
import Favorite from '../favorite';
import cn from '@/utils/class-names';
import Image from 'next/image';
import { CiSaveDown2 } from 'react-icons/ci';

export default function Grid({
  data,
  onDeleteItem,
  downLoadOrderFile,
}: {
  data: object[];
  onDeleteItem: (id: string) => void;
  downLoadOrderFile: any
}) {
  return (
    <div className="@container">
      <div className="grid grid-cols-1 gap-5 @md:grid-cols-2 @2xl:grid-cols-3 @3xl:grid-cols-4">
        {data?.map((item: any, index: number) => {
          return <Card item={item} key={index} onDeleteItem={onDeleteItem} downLoadOrderFile={downLoadOrderFile} />;
        })}
      </div>
    </div>
  );
}

export function Card({
  item,
  onDeleteItem,
  downLoadOrderFile,
  className,
}: {
  item: any;
  onDeleteItem: (id: string) => void;
  className?: string;
  downLoadOrderFile: any;
}) {
  return (
    <div
      className={cn(
        'relative rounded-lg border border-gray-200 bg-gray-0 p-5 shadow-sm transition-all hover:z-50 hover:-translate-y-1 hover:shadow-lg dark:bg-gray-50',
        className
      )}
    >
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gray-100">
        <Image
          src={item?.file?.avatar}
          alt={item?.file?.name}
          height={28}
          width={28}
        />
      </div>
      <Title
        as="h4"
        className="mb-1 truncate text-sm font-medium text-gray-800"
      >
        {item?.file?.name}
      </Title>
      <ul className="flex list-inside list-disc gap-3.5">
        <li className="list-none text-sm text-gray-500">{item?.folder}</li>
        <li className="text-sm text-gray-500">{item?.status} </li>
      </ul>
      <div className="absolute right-2 top-3 flex">
        <Favorite />
        <Popover
          placement="left"
          className="z-[99] min-w-[140px] px-0 dark:bg-gray-100 [&>svg]:dark:fill-gray-100"
          content={({ setOpen }) => (
            <div className="px-2 text-gray-900">
              <Button
                variant="text"
                onClick={() => { downLoadOrderFile(item?.id); setOpen(false) }}
                className="flex w-full items-center justify-start px-2 py-2.5 hover:bg-gray-100 focus:outline-none dark:hover:bg-gray-50"
              >
                <CiSaveDown2 className="mr-2 h-5 w-5 text-gray-700" />
                Download
              </Button>
              <Button
                variant="text"
                className="flex w-full items-center justify-start px-2 py-2.5 hover:bg-gray-100 focus:outline-none dark:hover:bg-gray-50"
                onClick={() => {
                  onDeleteItem(item?.id);
                  setOpen(false);
                }}
              >
                <PiTrashSimple className="mr-2 h-5 w-5 text-gray-500" />
                Delete
              </Button>
            </div>
          )}
        >
          <ActionIcon title={'More Options'} variant="text">
            <PiDotsThreeOutlineVerticalFill className="h-5 w-5 text-gray-500" />
          </ActionIcon>
        </Popover>
      </div>
    </div>
  );
}
