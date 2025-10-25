'use client';

import { PiPlusBold, PiXBold } from 'react-icons/pi';
import { useForm } from 'react-hook-form';
import { Form } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ActionIcon } from '@/components/ui/action-icon';
import { Title } from '@/components/ui/text';
import { Loader } from '@/components/ui/loader';
import { z } from 'zod';
import { Switch } from '@/components/ui/switch';
import { Modal } from 'rizzui';
import toast from 'react-hot-toast';
import { useEffect, useState } from 'react';
import PencilIcon from '@/assests/svgs/icons/pencil';
import { zodResolver } from '@hookform/resolvers/zod';

import {
  useCreateBrandMutation,
  useUpdateBrandMutation,
} from '@/services/brands';

// form zod validation schema
export const BrandSchema = z.object({
  name: z.string().min(1, { message: 'Required field' }),
  isActive: z.boolean().optional(),
});

const defaultValues = {
  name: '',
  isActive: true,
};
// generate form types from zod validation schema
export type BrandInput = z.infer<typeof BrandSchema>;

export default function UpsertBrand({ data }: any) {
  const [modalState, setModalState] = useState(false);

  const [createBrand, { isLoading: isCreateLoading }] =
    useCreateBrandMutation();

  const [updateBrand, { isLoading: isUpdateLoading }] =
    useUpdateBrandMutation();

  const handleOpenModal = () => {
    setModalState((prev) => !prev);
  };

  const methods = useForm({
    ...{ mode: 'onChange', defaultValues },
    resolver: zodResolver(BrandSchema),
  });

  const onSubmit = async (values: any) => {
    try {
      if (data) {
        const updatePayload = {
          _id: data?.id,
          name: values?.name,
          isActive: values?.isActive,
        };
        await updateBrand(updatePayload)?.unwrap();
        toast?.success(`Brand Updated Successfully!`);
      } else {
        await createBrand(values)?.unwrap();
        toast?.success(`Brand created Successfully!`);
      }
      methods?.reset();
      handleOpenModal();
    } catch (error: any) {
      toast?.error(error?.data?.message);
    }
  };
  useEffect(() => {
    if (data) {
      methods?.setValue('name', data?.brand?.name);
      methods?.setValue('isActive', data?.isActive);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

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
          Add New Brand
        </Button>
      )}

      {modalState && (
        <Modal
          isOpen={modalState}
          onClose={handleOpenModal}
          customSize={'700px'}
        >
          <Form<BrandInput>
            methods={methods}
            onSubmit={onSubmit}
            validationSchema={BrandSchema}
            className="grid grid-cols-1 gap-6 p-6 @container md:grid-cols-2 [&_.rizzui-input-label]:font-medium [&_.rizzui-input-label]:text-gray-900"
          >
            {({ register, formState: { errors } }) => {
              return (
                <>
                  <div className="col-span-full flex items-center justify-between">
                    <Title as="h4" className="font-semibold">
                      {data ? 'Edit' : 'Add New '} Brand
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
