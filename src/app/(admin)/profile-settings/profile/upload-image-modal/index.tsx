import dynamic from 'next/dynamic';
import React, { useState } from 'react';
import { Modal } from 'rizzui';
import { PiUploadLight } from 'react-icons/pi';

import { Button } from '@/components/ui/button';

const FileUpload = dynamic(() => import('@/components/file-upload'), {
  ssr: false,
});

const UpdatePhoto = () => {
  const [modalState, setModalState] = useState(false);
  const handleCloseModal = () => {
    setModalState(false);
  };
  return (
    <>
      <Button
        className="mt-4 w-full @lg:mt-0 @lg:w-auto dark:bg-gray-200 dark:text-white"
        onClick={() => setModalState(true)}
      >
        <PiUploadLight className="me-1.5 h-[17px] w-[17px]" />
        Update Photo
      </Button>
      {modalState && (
        <Modal isOpen={modalState} onClose={() => setModalState(false)}>
          <FileUpload
            type="profile"
            isSingleUpload
            handleCloseModal={handleCloseModal}
          />
        </Modal>
      )}
    </>
  );
};

export default UpdatePhoto;
