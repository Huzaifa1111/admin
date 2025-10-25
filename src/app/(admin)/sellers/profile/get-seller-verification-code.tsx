'use client';

import { PiXBold } from 'react-icons/pi';
import { useForm } from 'react-hook-form';
import { Form } from '@/components/ui/form';
import { Button } from '@/components/ui/button';
import { ActionIcon } from '@/components/ui/action-icon';
import { Title } from '@/components/ui/text';
import { Loader } from '@/components/ui/loader';
import { Password } from '@/components/ui/password';

import { z } from 'zod';
import { Modal } from 'rizzui';
import toast from 'react-hot-toast';
import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import Clipboard from './Clipboard';
import { FiEye } from 'react-icons/fi';
import { useRetrieveSellerCodeMutation } from '@/services/seller';

// form zod validation schema
export const getVerificationCodeSellerSchema = z.object({
  currentPassword: z.string().min(1, { message: 'Required field' }),
});

const defaultValues = {
  currentPassword: '',
};
// generate form types from zod validation schema
export type UpdateSellerInput = z.infer<typeof getVerificationCodeSellerSchema>;

export default function GetSellerVerificationCode({ sellerId }: any) {
  const [modalState, setModalState] = useState(false);
  const [retrieveSellerCode, result] = useRetrieveSellerCodeMutation();
  const handleOpenModal = () => {
    setModalState((prev) => !prev);
    !modalState && (result.data = {});
  };
  const methods = useForm({
    ...{ mode: 'onChange', defaultValues },
    resolver: zodResolver(getVerificationCodeSellerSchema),
  });

  const onSubmit = async (value: any) => {
    const payload = {
      sellerId,
      ...value,
    };
    try {
      await retrieveSellerCode?.(payload)?.unwrap?.();
      toast?.success(`Seller Verification Code retrieved Successfully!`);
    } catch (error: any) {
      toast?.error(error?.data?.message);
    }
  };

  return (
    <>
      <Button
        onClick={handleOpenModal}
        variant="outline"
        className="flex items-center gap-1"
      >
        <FiEye size={18} className="!mr-1" />
        Retrive Store Verification Code
      </Button>
      {modalState && (
        <Modal isOpen={modalState} onClose={handleOpenModal}>
          <Form<UpdateSellerInput>
            methods={methods}
            onSubmit={onSubmit}
            validationSchema={getVerificationCodeSellerSchema}
            className="grid grid-cols-1 gap-6 p-6 @container md:grid-cols-2 [&_.rizzui-input-label]:font-medium [&_.rizzui-input-label]:text-gray-900"
          >
            {({ register, formState: { errors } }) => {
              return (
                <>
                  <div className="col-span-full flex items-center justify-between">
                    <Title as="h4" className="font-semibold">
                      Seller Store Verification Code
                    </Title>
                    <ActionIcon
                      size="sm"
                      variant="text"
                      onClick={handleOpenModal}
                    >
                      <PiXBold className="h-auto w-5" />
                    </ActionIcon>
                  </div>
                  <Password
                    label="Password"
                    placeholder="Enter your password"
                    size={'lg'}
                    className="col-span-full [&>label>span]:font-medium"
                    {...register('currentPassword')}
                    error={errors?.currentPassword?.message}
                  />
                  <div className="col-span-full">
                    {result?.data?.data?.verifyCode && (
                      <Clipboard
                        verificationCode={result?.data?.data?.verifyCode}
                      />
                    )}
                  </div>

                  <div className="col-span-full flex items-center justify-end gap-4">
                    <Button
                      variant="outline"
                      onClick={handleOpenModal}
                      className="w-full @xl:w-auto"
                    >
                      Cancel
                    </Button>
                    <Button
                      type="submit"
                      isLoading={result?.isLoading}
                      className="w-full @xl:w-auto dark:bg-gray-200 dark:text-white dark:active:enabled:bg-gray-300"
                      disabled={result?.isLoading}
                    >
                      {result?.isLoading ? (
                        <Loader className="justify-center  " size="lg" />
                      ) : (
                        'Retrieve Code'
                      )}
                    </Button>
                  </div>
                </>
              );
            }}
          </Form>
        </Modal>
      )}
    </>
  );
}
