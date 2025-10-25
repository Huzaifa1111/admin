'use client';

import { PiPlusBold, PiXBold } from 'react-icons/pi';
import { useForm } from 'react-hook-form';
import { Form } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ActionIcon } from '@/components/ui/action-icon';
import { Title } from '@/components/ui/text';
import { Loader } from '@/components/ui/loader';
import { FaPlusCircle } from 'react-icons/fa';
import { IoIosRemoveCircle } from 'react-icons/io';
import { z } from 'zod';
import { Switch } from '@/components/ui/switch';
import { Modal } from 'rizzui';
import toast from 'react-hot-toast';
import { useEffect, useState } from 'react';
import PencilIcon from '@/assests/svgs/icons/pencil';
import { zodResolver } from '@hookform/resolvers/zod';

import {
  useCreateVariationMutation,
  useUpdateVariationMutation,
} from '@/services/variations';

// form zod validation schema
export const VariationsSchema = z.object({
  name: z.string().min(1, { message: 'Required field' }),
  isActive: z.boolean().optional(),
});

const defaultValues = {
  name: '',
  isActive: true,
};
// generate form types from zod validation schema
export type VariationsInput = z.infer<typeof VariationsSchema>;

export default function UpsertVariations({ data }: any) {
  const [modalState, setModalState] = useState(false);
  const [subVariations, setSubVariations] = useState<any>([]);

  const [createVariations, { isLoading: isCreateLoading }] =
    useCreateVariationMutation();

  const [updateVariations, { isLoading: isUpdateLoading }] =
    useUpdateVariationMutation();

  const handleOpenModal = () => {
    setModalState((prev) => !prev);
  };

  const methods = useForm({
    ...{ mode: 'onChange', defaultValues },
    resolver: zodResolver(VariationsSchema),
  });

  const handleChange = (index: number, e: any) => {
    setSubVariations(
      (prev: any) =>
        prev?.map?.((subVariations: any, idx: number) => {
          if (index !== idx) {
            return subVariations;
          }
          if (e?.target?.name === 'isActive') {
            return {
              ...subVariations,
              [e?.target?.name]: e?.target?.checked,
            };
          }
          return {
            ...subVariations,
            [e?.target?.name]: e?.target?.value,
          };
        })
    );
  };

  const handleAddSubVariations = () => {
    setSubVariations((prev: any) => [
      { subVariationsName: '', isActive: true },
      ...prev,
    ]);
  };

  const handleRemoveSubVariations = (index: number) => {
    setSubVariations(
      (prev: any) => prev?.filter((_: any, idx: number) => idx !== index)
    );
  };

  const onSubmit = async (values: any) => {
    try {
      if (data) {
        const updatePayload = {
          _id: data?.id,
          name: values?.name,
          isActive: values?.isActive,
          subVariations: subVariations?.map((subVariations: any) => ({
            name: subVariations?.subVariationsName,
            isActive: subVariations?.isActive,
          })),
        };
        await updateVariations(updatePayload)?.unwrap();
        toast?.success(`Variations Updated Successfully!`);
      } else {
        await createVariations(values)?.unwrap();
        toast?.success(`Variations created Successfully!`);
      }
      methods?.reset();
      handleOpenModal();
    } catch (error: any) {
      toast?.error(error?.data?.message);
    }
  };
  useEffect(() => {
    if (data) {
      methods?.setValue('name', data?.variation?.name);
      methods?.setValue('isActive', data?.isActive);
      data?.subVariations &&
        setSubVariations(
          data?.subVariations?.map?.((subVariations: any) => ({
            subVariationsName: subVariations?.name,
            isActive: subVariations?.isActive,
          })) ?? []
        );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data]);

  return (
    <>
      {data ? (
        <ActionIcon
          onClick={handleOpenModal}
          size="sm"
          variant="outline"
          aria-label={'Edit Seller'}
        >
          <PencilIcon className="h-4 w-4" />
        </ActionIcon>
      ) : (
        <Button
          tag="span"
          className="mt-4 cursor-pointer @lg:mt-0 @lg:w-auto dark:bg-gray-100 dark:text-white dark:active:bg-gray-100"
          onClick={handleOpenModal}
        >
          <PiPlusBold className="me-1 h-4 w-4" />
          Add New Variation
        </Button>
      )}

      {modalState && (
        <Modal
          isOpen={modalState}
          onClose={handleOpenModal}
          customSize={'700px'}
        >
          <Form<VariationsInput>
            methods={methods}
            onSubmit={onSubmit}
            validationSchema={VariationsSchema}
            className="grid grid-cols-1 gap-6 p-6 @container md:grid-cols-2 [&_.rizzui-input-label]:font-medium [&_.rizzui-input-label]:text-gray-900"
          >
            {({ register, formState: { errors } }) => {
              return (
                <>
                  <div className="col-span-full flex items-center justify-between">
                    <Title as="h4" className="font-semibold">
                      {data ? 'Edit' : 'Add'} Variations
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
                  />
                  <Switch
                    className="col-span-full"
                    variant="active"
                    label="Active"
                    {...register('isActive')}
                  />
                  {data && (
                    <>
                      <div className="col-span-full flex items-center justify-between gap-4">
                        <Title as="h4" className="col-span-full font-semibold">
                          SubVariations
                        </Title>
                        <ActionIcon
                          size="sm"
                          variant="text"
                          onClick={handleAddSubVariations}
                        >
                          <FaPlusCircle size={24} className="text-[#111111]" />
                        </ActionIcon>
                      </div>
                      {!!subVariations?.length && (
                        <div className="col-span-full max-h-[300px] overflow-y-scroll rounded-lg border border-solid p-4">
                          <div className="flex flex-col gap-4 ">
                            {subVariations?.map(
                              (subVariations: any, index: number) => (
                                <>
                                  <div className="flex-1 rounded-lg ">
                                    <div className="col-span-ful flex flex-1 items-center justify-between gap-4">
                                      <Input
                                        label="Name"
                                        name="subVariationsName"
                                        value={subVariations?.subVariationsName}
                                        className="flex-1"
                                        error={errors?.name?.message}
                                        onChange={(e) => handleChange(index, e)}
                                      />
                                      <ActionIcon
                                        size="sm"
                                        variant="text"
                                        onClick={() =>
                                          handleRemoveSubVariations(index)
                                        }
                                      >
                                        <IoIosRemoveCircle
                                          size={24}
                                          className="mt-5 text-[#d34040]"
                                        />
                                      </ActionIcon>
                                    </div>
                                    <Switch
                                      name="isActive"
                                      onChange={(e) => handleChange(index, e)}
                                      className="col-span-full mt-1"
                                      variant="active"
                                      label="Active"
                                      checked={subVariations?.isActive}
                                    />
                                  </div>
                                  {subVariations?.length - 1 !== index && (
                                    <div className="border-b border-solid" />
                                  )}
                                </>
                              )
                            )}
                          </div>
                        </div>
                      )}
                    </>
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
                      isLoading={data ? isUpdateLoading : isCreateLoading}
                      className="w-full @xl:w-auto dark:bg-gray-200 dark:text-white dark:active:enabled:bg-gray-300"
                      disabled={data ? isUpdateLoading : isCreateLoading}
                    >
                      {isUpdateLoading || isCreateLoading ? (
                        <Loader className="justify-center  " size="lg" />
                      ) : data ? (
                        'Update'
                      ) : (
                        'Create'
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
