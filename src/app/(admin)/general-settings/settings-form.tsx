'use client';
import { useEffect } from 'react';
import Image from 'next/image';
import dynamic from 'next/dynamic';
import { SubmitHandler, Controller, useForm } from 'react-hook-form';
import { PiEnvelopeSimple, PiSealCheckFill } from 'react-icons/pi';
import { Form } from '@/components/ui/form';
import { Title, Text } from '@/components/ui/text';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import toast from 'react-hot-toast';
import { Loader } from 'rizzui';
import {
  defaultValues,
  profileFormSchema,
  ProfileFormTypes,
} from '@/utils/validators/profile-settings.schema';
import FormGroup from '@/components/form-group';
import { PhoneNumber } from '@/components/ui/phone-input';
import Select from '@/components/ui/select';
import {
  useGetProfileDetailsQuery,
  useGetSettingsQuery,
  useUpdateProfileMutation,
  useUpdateSettingsMutation,
} from '@/services/admin-account'; 
import { pageSidesPadding } from '@/config/constants';
import { zodResolver } from '@hookform/resolvers/zod';
 
import { GeneralSettingsSchema, GeneralSettingsTypes } from '@/utils/validators/general-settings.schema';
 
// import { ProfileHeader } from '../profile-header';

export default function SettingsForm() {
  const { data: generalSettingsData } = useGetSettingsQuery({});

 
  const [updateSettings, result] = useUpdateSettingsMutation();


  const dropdownOptions = [{
    name: 'FIXED',
    value: 'fixed'
  }]

  const methods = useForm({
    ...{ mode: 'onChange' },
    resolver: zodResolver(GeneralSettingsSchema),
  });

  const onSubmit: SubmitHandler<GeneralSettingsTypes> = async (data) => {
    try {
      const formData = {
        shippingCostType: data?.shippingCostType,
        shippingCostValue: data?.shippingCostValue,
        password: data?.password
      };
      const res = await updateSettings(formData)?.unwrap();
      if (!res?.error) {
        toast.success(<Text as="b">{res.message}</Text>);
      }
    } catch (error:any) {
      toast.error(<Text as="b">{error?.data?.message}</Text>);
    }
  };

  useEffect(() => {
    methods?.setValue('shippingCostType', generalSettingsData?.data?.shippingCostType ?? '');
    methods?.setValue('shippingCostValue', generalSettingsData?.data?.shippingCostValue ?? '');
    methods?.setValue('password', '');

   
  }, [generalSettingsData, methods]);

  return (
    <>
      <Form<GeneralSettingsTypes> onSubmit={onSubmit} methods={methods}>
        {({ register, control, formState: { errors } }) => {
          return (
            <>
              <div
                className={`mx-auto mb-10 grid w-full max-w-screen-2xl gap-7 divide-y divide-dashed divide-gray-200 @2xl:gap-9 @3xl:gap-11 ${pageSidesPadding}`}
              >
                <div className="flex flex-wrap items-center justify-between gap-4">
                  
                 
                  <FormGroup
                    title="Type"
                    className="flex-1 basis-full pt-7 @2xl:pt-9 @3xl:grid-cols-12 @3xl:pt-11 xl:!basis-[48%]"
                  >
                    <div className="col-span-full">
                      <Controller
                        control={control}
                        name="shippingCostType"
                        render={({ field: { value, onChange } }) => (
                          <Select
                            label=""
                            labelClassName="text-gray-900"
                            dropdownClassName="p-2 gap-1 grid"
                            value={value}
                            isRequired={true}
                            onChange={onChange}
                            options={ dropdownOptions ?? []}
                            getOptionValue={(option) => option.value}
                            displayValue={(selected) =>
                              ( dropdownOptions ?? [])?.find(
                                (c: any) => c.value === selected
                              )?.name ?? 'Select Type'
                            }
                            error={errors?.shippingCostType?.message as string}
                          />
                        )}
                      />
                    </div>
                  </FormGroup>
                 
                  <FormGroup
                    title="Shipping Cost Value  (Per Product)"
                    className="flex-1 basis-full pt-7 @2xl:pt-9 @3xl:grid-cols-12 @3xl:pt-11 xl:!basis-[48%]"
                  >
                        
                    <Input
                      className="col-span-full"
                      placeholder="Shipping Cost Value"
                      type='number'
                      {...register('shippingCostValue')}
                      error={errors?.shippingCostValue?.message}
                    />
                    
                  </FormGroup>

                  <FormGroup
                    title="Enter Admin Password"
                    className="flex-1 basis-full pt-7 @2xl:pt-9 @3xl:grid-cols-12 @3xl:pt-11 xl:!basis-[48%]"
                  >
                        
                    <Input
                      className="col-span-full"
                      {...register('password')}
                      required={true}
                      error={errors?.password?.message}
                    />
                    
                  </FormGroup>
                   
                </div>
              </div>
              <div className="mt-6 flex w-auto items-center justify-end  gap-3">
                <Button
                  type="submit"
                  variant="solid"
                  className="px-16 dark:bg-gray-100 dark:text-white"
                  disabled={result?.isLoading}
                >
                  {result?.isLoading ? <Loader /> : 'Update'}
                </Button>
              </div>
            </>
          );
        }}
      </Form>
    </>
  );
}