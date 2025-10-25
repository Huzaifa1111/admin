'use client';

import {
  PiArrowLineDownBold,
  PiArrowLineUpBold,
  PiUploadLight,
} from 'react-icons/pi';
import { useModal } from './modal-views/use-modal';
import { Button } from '@/components/ui/button'; 

type ExportButtonProps = {
  modalView: React.ReactNode;
  btnFor?: string;
};

export default function UploadButton({
  modalView,
  btnFor = '',
}: ExportButtonProps) {
  const { openModal } = useModal();
  return (
    <Button
      className="mt-4 @lg:mt-0 @lg:w-auto dark:bg-gray-200 dark:text-white items-center align-center"
      onClick={() =>
        openModal({
          view: modalView,
          customSize: '900px',
  
        })
      }
    >
      {/* <PiUploadLight className="me-1.5 h-[17px] w-[17px]" /> */}
       Update
    </Button>
  );
}
