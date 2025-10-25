'use client';

import { PiXBold } from 'react-icons/pi';
import { Controller, useForm } from 'react-hook-form';
import { Form } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ActionIcon } from '@/components/ui/action-icon';
import { Title } from '@/components/ui/text';
import Select from '@/components/ui/select';
import { Loader } from '@/components/ui/loader';

const storeStatuses = [
  {
    name: 'Pending',
    value: 'pending',
  },
  {
    name: 'Otp Verified',
    value: 'otp_verified',
  },
  {
    name: 'Verified',
    value: 'verified',
  },
  {
    name: 'Rejected',
    value: 'rejected',
  },
];

const userBlockStatus = [
  {
    name: 'Blocked',
    value: 'Blocked',
  },
  {
    name: 'Unblocked',
    value: 'Unblocked',
  },
];

import { z } from 'zod';
import { validateEmail } from '@/utils/validators/common-rules';
import { Modal } from 'rizzui';
import { useUpdateSellerMutation } from '@/services/seller';
import toast from 'react-hot-toast';
import { useEffect, useState } from 'react';
import PencilIcon from '@/assests/svgs/icons/pencil';
import { zodResolver } from '@hookform/resolvers/zod';

// form zod validation schema
export const updateSellerSchema = z.object({
  name: z.string().min(1, { message: 'Required field' }),
  email: validateEmail,
  storeStatus: z.string().min(1, { message: 'Required field' }),
  isBlockedStatus: z.string().min(1, { message: 'Required field' }),
  confirmation: z.string()
}).refine((data) => data.confirmation === 'Confirm', {
  message: "Enter confirmation text",
  path: ["confirmation"]
})

const defaultValues = {
  name: '',
  email: '',
  storeStatus: '',
  isBlockedStatus: '',
};
// generate form types from zod validation schema
export type UpdateSellerInput = z.infer<typeof updateSellerSchema>;

export default function UpdateSeller({ data, btnTitle = '' }: any) {
  const [modalState, setModalState] = useState(false);

  const [updateSeller, result] = useUpdateSellerMutation();
  const handleOpenModal = () => {
    setModalState((prev) => !prev);
  };
  const methods = useForm({
    ...{ mode: 'onChange', defaultValues },
    resolver: zodResolver(updateSellerSchema),
  });

  const onSubmit = async (values: any) => {
    try {
      const payload = {
        sellerId: data?.id,
        storeStatus: values?.storeStatus,
        isBlocked: values?.isBlocked,
      };

      await updateSeller?.(payload)?.unwrap?.();
      toast?.success(`Seller Updated Successfully!`);
      handleOpenModal();
    } catch (error: any) {
      toast?.error(error?.data?.message);
    }
  };

  useEffect(() => {
    methods?.setValue(
      'name',
      `${data?.seller?.firstName} ${data?.seller?.lastName}`
    );
    methods?.setValue('email', data?.email);
    methods?.setValue('storeStatus', data?.storeStatus);
    methods?.setValue('isBlockedStatus', data?.isBlocked);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data]);

  return (
    <>
      {btnTitle ? (
        <Button
          onClick={handleOpenModal}
          variant="outline"
          className="flex items-center gap-1"
        >
          <PencilIcon className="!mr-1 h-4 w-4" />
          {btnTitle}
        </Button>
      ) : (
        <ActionIcon
          onClick={handleOpenModal}
          size="sm"
          variant="outline"
          aria-label={'Edit Seller'}
        >
          <PencilIcon className="h-4 w-4" />
        </ActionIcon>
      )}
      {modalState && (
        <Modal
          isOpen={modalState}
          onClose={handleOpenModal}
          customSize={'900px'}
        >
          <Form<UpdateSellerInput>
            methods={methods}
            onSubmit={onSubmit}
            validationSchema={updateSellerSchema}
            className="grid grid-cols-1 gap-6 p-6 @container md:grid-cols-2 [&_.rizzui-input-label]:font-medium [&_.rizzui-input-label]:text-gray-900"
          >
            {({ register, control, formState: { errors } }) => {
              return (
                <>
                  <div className="col-span-full flex items-center justify-between">
                    <Title as="h4" className="font-semibold">
                      Update Seller
                    </Title>
                    <ActionIcon
                      size="sm"
                      variant="text"
                      onClick={handleOpenModal}
                    >
                      <PiXBold className="h-auto w-5" />
                    </ActionIcon>
                  </div>
                  <Input
                    label="Name"
                    {...register('name')}
                    className="col-span-full"
                    error={errors?.name?.message}
                    disabled
                  />
                  <Input
                    label="Email"
                    placeholder="Enter user's Email Address"
                    className="col-span-full"
                    {...register('email')}
                    error={errors?.email?.message}
                    disabled
                  />

                  <Controller
                    name="storeStatus"
                    control={control}
                    render={({ field: { name, onChange, value } }) => (
                      <Select
                        options={storeStatuses}
                        value={value}
                        onChange={onChange}
                        name={name}
                        label="Store Status"
                        error={errors?.storeStatus?.message}
                        getOptionValue={(option) => option?.value}
                        displayValue={(selected: string) =>
                          storeStatuses.find(
                            (option) => option?.value === selected
                          )?.name ?? selected
                        }
                      />
                    )}
                  />

                  <Controller
                    name="isBlockedStatus"
                    control={control}
                    render={({ field: { name, onChange, value } }) => (
                      <Select
                        options={userBlockStatus}
                        value={value}
                        onChange={onChange}
                        name={name}
                        label="User Block Status"
                        error={errors?.isBlockedStatus?.message}
                        getOptionValue={(option) => option?.value}
                        displayValue={(selected: string) =>
                          userBlockStatus.find(
                            (option) => option?.value === selected
                          )?.name ?? selected
                        }
                      />
                    )}
                  />


                  <Input
                    label="Confirmation (Enter Confirm Below)"
                    {...register('confirmation')}
                    className="col-span-full"
                    error={errors?.confirmation?.message}

                  />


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
                        'Update'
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
