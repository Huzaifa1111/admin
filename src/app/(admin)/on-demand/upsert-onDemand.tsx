'use client';

import { PiPlusBold, PiXBold, PiCheckCircleFill } from 'react-icons/pi';
import { Controller, useFieldArray, useForm } from 'react-hook-form';
import { Form } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ActionIcon } from '@/components/ui/action-icon';
import { Title, Text } from '@/components/ui/text';
import { Loader } from '@/components/ui/loader';
import { any, z } from 'zod';
import { Modal } from 'rizzui';
import toast from 'react-hot-toast';
import { useEffect, useState } from 'react';
import PencilIcon from '@/assests/svgs/icons/pencil';
import { useUpdateOnDemandMutation } from '@/services/onDemand';
import SelectLoader from '@/components/loader/select-loader';
import dynamic from 'next/dynamic';
import QuillLoader from '@/components/loader/quill-loader';
import { RadioGroup } from '@/components/ui/radio-group';
import { AdvancedRadio } from '@/components/ui/advanced-radio';
import EyeIcon from '@/assests/svgs/icons/eye';

const Select = dynamic(() => import('@/components/ui/select'), {
  ssr: false,
  loading: () => <SelectLoader />,
});

const QuillEditor = dynamic(() => import('@/components/ui/quill-editor'), {
  ssr: false,
  loading: () => <QuillLoader className="col-span-full h-[143px]" />,
});

const statusOptions = [
  {
    value: 'pending',
    name: 'Pending',
  },
  {
    value: 'accepted',
    name: 'Accepted',
  },
  {
    value: 'rejected',
    name: 'Rejected',
  },
];

// Type option
export const typeOption = [
  {
    value: 'fixed',
    name: 'fixed',
  },
  {
    value: 'variable',
    name: 'variable',
  },
];

// form zod validation schema
export const OnDemandSchema = z.object({
  title: z.string().min(1, { message: 'Required field!' }),
  message: z.string().min(1, { message: 'Required field!' }),
  productType: z.string().min(1, { message: 'Required field!' }),
  status: z.string().min(1, { message: 'Required field!' }),
  qty: z.number().min(1, { message: 'Required field!' }),
  reason: z.string().min(1, { message: 'Required field!' }),
  variations: z.array(z.object({})).min(1, { message: `Required field!` }),
});

const defaultValues = {
  title: '',
  status: '',
  message: '',
  productType: '',
  qty: '',
  reason: '',
  referrenceLink: '',
  variations: [],
};
// generate form types from zod validation schema
export type OnDemandInput = z.infer<typeof OnDemandSchema>;

export default function UpsertOnDemand({ data }: any) {
  const [modalState, setModalState] = useState(false);

  const [updateOnDemand, { isLoading: isUpdateLoading }] =
    useUpdateOnDemandMutation();

  const handleOpenModal = () => {
    setModalState((prev) => !prev);
  };

  const methods = useForm({
    ...{ mode: 'onChange', defaultValues },
  });

  const {
    getValues,
    watch,
    reset,
    formState: { errors },
    setValue,
    control,
    register,
  } = methods;

  const currentStatus = watch('status');

  const onSubmit = async () => {
    try {
      const formData = getValues();
      const updatePayload = {
        _id: data?.id,
        status: formData?.status,
        reason: formData?.reason,
      };

      await updateOnDemand(updatePayload)?.unwrap();
      toast?.success(`OnDemand Updated Successfully!`);
      reset();
      handleOpenModal();
    } catch (error: any) {
      toast?.error(error?.data?.message);
    }
  };



  const { fields, append, remove } = useFieldArray<any>({
    control,
    name: "variations",
  });

  // set fields value for update case
  useEffect(() => {
    if (data) {
      setValue('title', data?.title);
      setValue('productType', data?.productType);
      setValue('qty', data?.quantity);
      setValue('referrenceLink', data?.referrenceLink);
      setValue('message', data?.message);
      setValue('status', data?.status);
      setValue('variations', data?.variations);
      setValue('reason', data?.reason);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      {data ? (<>{
        data?.status?.toLowerCase?.() === "pending" ?
          <ActionIcon
            onClick={handleOpenModal}
            size="sm"
            variant="outline"
            aria-label={'Edit Seller'}
          >
            <PencilIcon className="h-4 w-4" />
          </ActionIcon> : <ActionIcon onClick={handleOpenModal} size="sm" variant="outline" aria-label={'View Seller'}>
            <EyeIcon className="h-4 w-4" />
          </ActionIcon>
      }
      </>
      ) : (
        <Button
          tag="span"
          className="mt-4 cursor-pointer @lg:mt-0 @lg:w-auto dark:bg-gray-100 dark:text-white dark:active:bg-gray-100"
          onClick={handleOpenModal}
        >
          <PiPlusBold className="me-1 h-4 w-4" />
          Add New On Demand
        </Button>
      )}

      {modalState && (
        <Modal
          isOpen={modalState}
          onClose={handleOpenModal}
          customSize={'700px'}
        >
          <Form<OnDemandInput>
            methods={methods}
            onSubmit={onSubmit}
            validationSchema={OnDemandSchema}
            className="grid grid-cols-1 gap-6 p-6 @container md:grid-cols-2 [&_.rizzui-input-label]:font-medium [&_.rizzui-input-label]:text-gray-900"
          >
            {() => {
              return (
                <>
                  <div className="col-span-full flex items-center justify-between">
                    <Title as="h4" className="font-semibold">
                      {data?.status?.toLowerCase?.() !== "pending" ? 'View' : 'Edit'} On Demand Product Request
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
                    disabled
                    label="Title"
                    {...register('title')}
                    className="col-span-full"
                    error={errors?.title?.message}
                  />

                  <Controller
                    name="productType"
                    control={control}
                    render={({ field: { onChange, value } }) => (
                      <Select
                        disabled
                        options={typeOption}
                        value={value}
                        onChange={onChange}
                        label="Product Type"
                        error={errors?.productType?.message as string}
                        getOptionValue={(option) => option?.name}
                      />
                    )}
                  />

                  <Input
                    disabled
                    label="Quantity"
                    {...register('qty')}
                    error={errors?.qty?.message}
                    type="number"
                  />

                  <Input
                    disabled
                    label="Reference Link"
                    {...register('referrenceLink')}
                    className="col-span-full"
                    error={errors?.referrenceLink?.message}
                  />

                  {fields?.map((item: any, index: number) => (
                    <div
                      key={item?.id}
                      className="col-span-full flex flex-wrap gap-4 xl:gap-7"
                    >
                      <Controller
                        name={`variations`}
                        control={control}
                        render={() => (
                          <Select
                            options={[]}
                            value={item?.name}
                            label="Variant"
                            className="w-full flex-1 @2xl:w-auto @2xl:flex-grow"
                            getOptionValue={(option) => ({ ...option })}
                            disabled
                          />
                        )}
                      />
                      {!!item?.subVariations?.length && (
                        <>
                          {!!item?.subVariations?.length &&
                            item?.subVariations?.map((subVariation: any) => (
                              <>
                                <Controller
                                  name={`variations`}
                                  control={control}
                                  render={() => (
                                    <Select
                                      options={[]}
                                      value={subVariation?.name}
                                      disabled
                                      label="Sub Variant"
                                      className="w-full flex-1 @2xl:w-auto @2xl:flex-grow"
                                      getOptionValue={(option) => ({
                                        ...option,
                                      })}
                                    />
                                  )}
                                />
                                <Input
                                  type="number"
                                  label="Quantity"
                                  className={`col-span-full flex-1`}
                                  placeholder="Enter Quantity here"
                                  value={subVariation?.qty}
                                  disabled
                                />
                              </>
                            ))}
                        </>
                      )}
                    </div>
                  ))}
                  <Controller
                    control={control}
                    name="message"
                    render={({ field: { value } }) => (
                      <div className="col-span-full">
                        <Text className="mb-[6px] font-medium text-[#111111]">
                          Message
                        </Text>
                        <div
                          dangerouslySetInnerHTML={{ __html: value }}
                          className="col-span-full cursor-not-allowed rounded-lg border border-solid bg-[#f1f1f1] p-4"
                        />
                      </div>
                    )}
                  />
                  <Controller
                    name="status"
                    control={control}
                    render={({ field: { value, onChange } }) => (
                      <div className="col-span-full">
                        <Text className="mb-[6px] font-medium text-[#111111]">
                          Status
                        </Text>
                        <RadioGroup
                          value={value}
                          setValue={onChange}
                          className="col-span-full grid gap-4 @4xl:gap-6 lg:grid-cols-3"
                        >
                          {statusOptions?.map((item) => (
                            <AdvancedRadio
                              key={item?.value}
                              value={item?.value}
                              disabled={data?.status?.toLowerCase?.() !== "pending"}
                              className={`flex ${data?.status?.toLowerCase?.() !== "pending" && "!cursor-not-allowed !bg-[#f1f1f1]"} justify-between gap-6 rounded-xl border border-gray-200 p-6 text-gray-600 hover:cursor-pointer hover:border-gray-700 @4xl:gap-20`}
                              inputClassName="[&:checked:enabled~span]:ring-1 [&:checked:enabled~span]:ring-offset-0 [&:checked:enabled~span]:ring-gray-700 [&:checked:enabled~span]:border-gray-700 [&:checked~span>.icon]:block"
                            >
                              <span>{item?.name}</span>
                              <PiCheckCircleFill className="icon hidden h-5 min-w-[1.25rem] text-gray-900" />
                            </AdvancedRadio>
                          ))}
                        </RadioGroup>
                      </div>
                    )}
                  />
                  {currentStatus != 'pending' && (
                    <Input
                      label="Reason"
                      {...register('reason')}
                      className="col-span-full"
                      error={errors?.reason?.message}
                      disabled={data?.status?.toLowerCase?.() !== "pending"}
                    />
                  )}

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
                      isLoading={isUpdateLoading}
                      className="w-full @xl:w-auto dark:bg-gray-200 dark:text-white dark:active:enabled:bg-gray-300"
                      disabled={isUpdateLoading || data?.status?.toLowerCase?.() !== "pending"}
                    >
                      {isUpdateLoading ? (
                        <Loader className="justify-center " size="lg" />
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
