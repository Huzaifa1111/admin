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
  useCreateCategoryMutation,
  useUpdateCategoryMutation,
} from '@/services/categories';

// form zod validation schema
export const categorySchema = z.object({
  name: z.string().min(1, { message: 'Required field' }),
  isActive: z.boolean().optional(),
});

const defaultValues = {
  name: '',
  isActive: true,
};
// generate form types from zod validation schema
export type CategoryInput = z.infer<typeof categorySchema>;

export default function UpsertCategory({ data }: any) {
  const [modalState, setModalState] = useState(false);
  const [subCategories, setSubCategories] = useState<any>([]);

  const [createCategory, { isLoading: isCreateLoading }] =
    useCreateCategoryMutation();

  const [updateCategory, { isLoading: isUpdateLoading }] =
    useUpdateCategoryMutation();

  const handleOpenModal = () => {
    setModalState((prev) => !prev);
  };

  const methods = useForm({
    ...{ mode: 'onChange', defaultValues },
    resolver: zodResolver(categorySchema),
  });

  const handleChange = (index: number, e: any) => {
    setSubCategories(
      (prev: any) =>
        prev?.map?.((subCategory: any, idx: number) => {
          if (index !== idx) {
            return subCategory;
          }
          if (e?.target?.name === 'isActive') {
            return {
              ...subCategory,
              [e?.target?.name]: e?.target?.checked,
            };
          }
          return {
            ...subCategory,
            [e?.target?.name]: e?.target?.value,
          };
        })
    );
  };

  const handleAddSubcategory = () => {
    setSubCategories((prev: any) => [
      { subCategoryName: '', isActive: true },
      ...prev,
    ]);
  };

  const handleRemoveSubcategory = (index: number) => {
    setSubCategories(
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
          subCategories: subCategories?.map((subcategory: any) => ({
            name: subcategory?.subCategoryName,
            isActive: subcategory?.isActive,
          })),
        };
        await updateCategory(updatePayload)?.unwrap();
        toast?.success(`Category Updated Successfully!`);
      } else {
        await createCategory(values)?.unwrap();
        toast?.success(`Category created Successfully!`);
      }
      methods?.reset();
      handleOpenModal();
    } catch (error: any) {
      toast?.error(error?.data?.message);
    }
  };

  useEffect(() => {
    if (data) {
      methods?.setValue('name', data?.category?.name);
      methods?.setValue('isActive', data?.isActive);
      data?.subCategories &&
        setSubCategories(
          data?.subCategories?.map?.((subCategory: any) => ({
            subCategoryName: subCategory?.name,
            isActive: subCategory?.isActive,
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
          Add New Category
        </Button>
      )}

      {modalState && (
        <Modal
          isOpen={modalState}
          onClose={handleOpenModal}
          customSize={'700px'}
        >
          <Form<CategoryInput>
            methods={methods}
            onSubmit={onSubmit}
            validationSchema={categorySchema}
            className="grid grid-cols-1 gap-6 p-6 @container md:grid-cols-2 [&_.rizzui-input-label]:font-medium [&_.rizzui-input-label]:text-gray-900"
          >
            {({ register, formState: { errors } }) => {
              return (
                <>
                  <div className="col-span-full flex items-center justify-between">
                    <Title as="h4" className="font-semibold">
                      {data ? 'Edit' : 'Add'} Category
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
                          Subcategories
                        </Title>
                        <ActionIcon
                          size="sm"
                          variant="text"
                          onClick={handleAddSubcategory}
                        >
                          <FaPlusCircle size={24} className="text-[#111111]" />
                        </ActionIcon>
                      </div>
                      {!!subCategories?.length && (
                        <div className="col-span-full max-h-[300px] overflow-y-scroll rounded-lg border border-solid p-4">
                          <div className="flex flex-col gap-4 ">
                            {subCategories?.map(
                              (subCategory: any, index: number) => (
                                <>
                                  <div className="flex-1 rounded-lg ">
                                    <div className="col-span-ful flex flex-1 items-center justify-between gap-4">
                                      <Input
                                        label="Name"
                                        name="subCategoryName"
                                        value={subCategory?.subCategoryName}
                                        className="flex-1"
                                        error={errors?.name?.message}
                                        onChange={(e) => handleChange(index, e)}
                                      />
                                      <ActionIcon
                                        size="sm"
                                        variant="text"
                                        onClick={() =>
                                          handleRemoveSubcategory(index)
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
                                      checked={subCategory?.isActive}
                                    />
                                  </div>
                                  {subCategories?.length - 1 !== index && (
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
