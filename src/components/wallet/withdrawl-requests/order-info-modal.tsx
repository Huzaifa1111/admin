'use client';

import { Modal } from 'rizzui';
import { useState } from 'react';
import { PiXBold } from 'react-icons/pi';
import { Button } from '@/components/ui/button';
import { ActionIcon } from '@/components/ui/action-icon';
import { Title, Text } from '@/components/ui/text';
import { IoIosInformationCircleOutline } from "react-icons/io";
import dayjs from 'dayjs';

export default function OrderInfoModal({ data }: any) {
  const [modalState, setModalState] = useState(false);
  const handleOpenModal = () => {
    setModalState((prev) => !prev);
  };

  const infoData = {
    "Request Status": data?.status.toUpperCase() ?? "N/A",
    "Updated At": data?.updatedAt ? dayjs(data?.updatedAt).format('DD MMM YYYY HH:mm:ss') : "N/A",
    "Transfer Date": data?.createdAt ? dayjs(data?.createdAt).format('DD MMM YYYY HH:mm:ss') : "N/A",
    "Remarks": data?.remarks ?? "N/A",
   
  }

  return (
    <>
      <ActionIcon
        onClick={handleOpenModal}
        size="sm"
        variant="outline"
        aria-label={'Request Info'}
      >
        <IoIosInformationCircleOutline className='text-[#ca8a04]' />
      </ActionIcon>

      {modalState && (
        <Modal
          isOpen={modalState}
          onClose={handleOpenModal}
          customSize={'700px'}
        >
          <div className="grid grid-cols-1 gap-6 p-6 @container md:grid-cols-2 [&_.rizzui-input-label]:font-medium [&_.rizzui-input-label]:text-gray-900">
            <div className='col-span-full '>
              <div className="flex items-center justify-between">
                <Title as="h4" className="font-semibold">
                Request Info
                </Title>
                <ActionIcon
                  size="sm"
                  variant="text"
                  onClick={handleOpenModal}
                >
                  <PiXBold className="h-auto w-5" />
                </ActionIcon>
              </div>
              <div className='border-b border-solid col-span-full mt-2' />
            </div>
            {
              Object.entries(infoData)?.map(([key, value]) =>
                <div key={key} className='col-span-full'>
                  <Title as="h4" className="font-semibold col-span-full pb-1">
                    {key}
                  </Title>
                  {
                    Array.isArray(value) ? data?.errorsArray?.map((text: string, index: number) =>
                      <Text key={index}>{text}</Text>
                    ) : <Text>{value}</Text>
                  }
                </div>
              )
            }
            <div className="col-span-full flex items-center justify-end">
              <Button
                onClick={handleOpenModal}
                className="w-full @xl:w-auto dark:bg-gray-200 dark:text-white dark:active:enabled:bg-gray-300"
              >
                Close
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </>
  );
}