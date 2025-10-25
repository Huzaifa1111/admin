'use client';

import { PiXBold } from 'react-icons/pi';
import { Controller, useForm } from 'react-hook-form';
import { Form } from '@/components/ui/form';
import { Button } from '@/components/ui/button';
import { ActionIcon } from '@/components/ui/action-icon';
import { Title, Text } from '@/components/ui/text';
import { Loader } from '@/components/ui/loader';
import { z } from 'zod';
import { Modal } from 'rizzui';
import toast from 'react-hot-toast';
import { useState, useEffect } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import dynamic from 'next/dynamic';
import SelectLoader from '@/components/loader/select-loader';
import { Password } from '@/components/ui/password';
import PencilIcon from '@/assests/svgs/icons/pencil';
import { Input } from '@/components/ui/input';
import { useUpdateOrderFileStatusMutation } from '@/services/orderFiles';

const Select = dynamic(() => import('@/components/ui/select'), {
  ssr: false,
  loading: () => <SelectLoader />,
});

export const statusOption: any = [
  { name: "pending" },
  { name: "processing" },
  { name: "completed" },
  { name: "on_hold" },
  { name: "rejected" },
];

// form zod validation schema
export const UpdateOrderSchema = z.object({
  status: z.string().min(1, { message: 'Required field' }),
  remarks: z.string(),
  transferDate: z.date(),
  currentPassword: z.string().min(1, { message: 'Required field' }),
});



const defaultValues = {
  status: '',
  reason: '',
  currentPassword: '',
};
// generate form types from zod validation schema
export type UpdateOrderInput = z.infer<typeof UpdateOrderSchema>;

export default function UpdateRequestStatus({ fileId, status }: any) {
  const [modalState, setModalState] = useState(false);

  const [updateOrder, result] = useUpdateOrderFileStatusMutation();

  const handleOpenModal = () => {
    setModalState((prev) => !prev);
  };

  const methods = useForm({
    ...{ mode: 'onChange', defaultValues },
    resolver: zodResolver(UpdateOrderSchema),
  });
  const selectedStatus = methods?.watch("status");

  const onSubmit = async (values: any) => {
    try {
      let payload: any = { fileId };
      values?.status && (payload.status = values?.status);
      values?.reason && (payload.reason = values?.reason);
      values?.currentPassword && (payload.currentPassword = values?.currentPassword);

      await updateOrder(payload).unwrap()
      toast?.success(`Order File Status updated Successfully!`);
      methods?.reset();
      handleOpenModal();
    } catch (error: any) {
      toast?.error(error?.data?.message ?? "Something went wrong!");
    }
  };

  useEffect(() => {
    status && methods?.setValue("status", status)
  }, [status])

  return (
    <>
      <Button
        variant="text"
        className="flex w-full items-center justify-start px-2 py-2 hover:bg-gray-100 focus:outline-none dark:hover:bg-gray-50"
        onClick={() => setModalState(true)}
      >
        <PencilIcon className="!mr-1 h-4 w-4" />
        Update Status
      </Button>

      {modalState && (
        <Modal
          isOpen={modalState}
          onClose={result?.isLoading ? () => { } : handleOpenModal}
          customSize={'700px'}
        >
          <Form<UpdateOrderInput>
            methods={methods}
            onSubmit={onSubmit}
            validationSchema={UpdateOrderSchema}
            className="grid grid-cols-1 gap-6 p-6 @container md:grid-cols-2 [&_.rizzui-input-label]:font-medium [&_.rizzui-input-label]:text-gray-900"
          >
            {({ register, formState: { errors } }) => {
              return (
                <>
                  <div className="col-span-full flex items-center justify-between">
                    <Title as="h4" className="font-semibold">
                      Withdrawl Request Update
                    </Title>
                    <ActionIcon
                      size="sm"
                      variant="text"
                      onClick={handleOpenModal}
                    >
                      <PiXBold className="h-auto w-5" />
                    </ActionIcon>
                  </div>
                  <div className='col-span-full flex flex-col gap-1'>
                    <Text className='font-semibold text-base'> Note:</Text>
                    <Text className='font-medium text-base'>
                      Be careful while changing the status of the request. Your action will notify the end user/seller.
                    </Text>
                    <Text className='font-medium text-base'>1- Please do confirm the orders and total amount before</Text>
                    <Text className='font-medium text-base'>2- Make status processing first before completing it.</Text>
                    <Text className='font-medium text-base'>3- Upload receipt and other data to update record properly </Text>
                  </div >

                  <Controller
                    name="status"
                    control={methods?.control}
                    render={({ field: { onChange, value } }) => (
                      <Select
                        options={statusOption}
                        value={value}
                        onChange={onChange}
                        label="Status"
                        className="col-span-full"
                        error={errors?.status?.message as string}
                        getOptionValue={(option) => option?.name}
                      />
                    )}
                  />
                   
                    <Input
                      label="Remarks"
                      placeholder="e.g Amount has been transfered"
                      className="col-span-full"
                      {...register('remarks')}
                      error={errors?.remarks?.message as string}
                    />


                  { selectedStatus=='completed' &&  <Input
                  type='date'
                      label="Transfer Date"
                      placeholder="date of transfer"
                      className="col-span-full"
                      {...register('transferDate')}
                      error={errors?.transferDate?.message as string}
                    />
                  }

                  <Password
                    label="Current Password"
                    {...register('currentPassword')}
                    className="col-span-full"
                    placeholder="Password"
                    error={errors?.currentPassword?.message}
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
        </Modal >
      )
      }
    </>
  );
}
