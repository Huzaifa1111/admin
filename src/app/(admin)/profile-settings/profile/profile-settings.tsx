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
  useUpdateProfileMutation,
} from '@/services/admin-account';
import { useGetCountriesListQuery } from '@/services/common';
import { pageSidesPadding } from '@/config/constants';
import { zodResolver } from '@hookform/resolvers/zod';
import { isEmpty } from 'lodash';
import UpdatePhoto from './upload-image-modal';
import { ProfileHeader } from '../profile-header';

export default function ProfileSettingsView() {
  const { data: userData } = useGetProfileDetailsQuery({});

  const { data: countriesList = [] } = useGetCountriesListQuery({});

  const [updateProfile, result] = useUpdateProfileMutation();

  const methods = useForm({
    ...{ mode: 'onChange', defaultValues },
    resolver: zodResolver(profileFormSchema),
  });

  const onSubmit: SubmitHandler<ProfileFormTypes> = async (data) => {
    try {
      const formData = {
        firstName: data?.firstName,
        lastName: data?.lastName,
        mobile: data?.mobile,
        countryId: data?.country,
      };
      const res = await updateProfile(formData)?.unwrap();
      if (!res?.error) {
        toast.success(<Text as="b">{res.message}</Text>);
      }
    } catch (error) {
      toast.error(<Text as="b">Unable to udpate please try again</Text>);
    }
  };

  useEffect(() => {
    methods?.setValue('firstName', userData?.data?.firstName ?? '');
    methods?.setValue('lastName', userData?.data?.lastName ?? '');
    methods?.setValue('country', userData?.data?.country?.countryId ?? '');
    methods?.setValue('mobile', userData?.data?.mobile ?? '');
    methods?.setValue('email', userData?.data?.email ?? '');
  }, [userData, methods]);

  return (
    <>
      <Form<ProfileFormTypes> onSubmit={onSubmit} methods={methods}>
        {({ register, control, formState: { errors } }) => {
          return (
            <>
              <ProfileHeader
                profileAvatar={userData?.data?.profileAvatar}
                title={
                  userData?.data?.firstName
                    ? userData?.data?.firstName + ' ' + userData?.data?.lastName
                    : userData?.data?.email
                }
                description="Update your photo and personal details."
              >
                <div className="w-full sm:w-auto md:ms-auto">
                  <UpdatePhoto />
                </div>
              </ProfileHeader>
              <div
                className={`mx-auto mb-10 grid w-full max-w-screen-2xl gap-7 divide-y divide-dashed divide-gray-200 @2xl:gap-9 @3xl:gap-11 ${pageSidesPadding}`}
              >
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <FormGroup
                    title="First Name"
                    className="flex-1 basis-full pt-7 @2xl:pt-9 @3xl:grid-cols-12 @3xl:pt-11 xl:!basis-[48%]"
                  >
                    <Input
                      className="col-span-full"
                      placeholder="First Name"
                      {...register('firstName')}
                      error={errors?.firstName?.message}
                    />
                  </FormGroup>
                  <FormGroup
                    title="Last Name"
                    className="flex-1 basis-full pt-7 @2xl:pt-9 @3xl:grid-cols-12 @3xl:pt-11 xl:!basis-[48%]"
                  >
                    <Input
                      className="col-span-full"
                      placeholder="Last Name"
                      {...register('lastName')}
                      error={errors?.lastName?.message}
                    />
                  </FormGroup>
                  <FormGroup
                    title="Email"
                    className="flex-1 basis-full pt-7 @2xl:pt-9 @3xl:grid-cols-12 @3xl:pt-11 xl:!basis-[48%]"
                  >
                    <Input
                      prefix={
                        <PiEnvelopeSimple className="h-6 w-6 text-gray-500" />
                      }
                      type="email"
                      disabled
                      value={userData?.data?.email}
                      className="col-span-full"
                      placeholder="georgia.young@example.com"
                    />
                  </FormGroup>
                  <FormGroup
                    title="Phone number"
                    className="flex-1 basis-full pt-7 @2xl:pt-9 @3xl:grid-cols-12 @3xl:pt-11 xl:!basis-[48%]"
                  >
                    <Controller
                      name="mobile"
                      control={control}
                      render={({ field: { value, onChange } }) => (
                        <PhoneNumber
                          label=""
                          country="ae"
                          onChange={onChange}
                          value={value}
                          error={errors?.mobile?.message}
                        />
                      )}
                    />
                  </FormGroup>
                  <FormGroup
                    title="Country"
                    className="flex-1 basis-full pt-7 @2xl:pt-9 @3xl:grid-cols-12 @3xl:pt-11 xl:!basis-[48%]"
                  >
                    <div className="col-span-full">
                      <Controller
                        control={control}
                        name="country"
                        render={({ field: { value, onChange } }) => (
                          <Select
                            label=""
                            labelClassName="text-gray-900"
                            dropdownClassName="p-2 gap-1 grid"
                            value={value}
                            onChange={onChange}
                            options={countriesList?.data ?? []}
                            getOptionValue={(option) => option.countryId}
                            displayValue={(selected) =>
                              (countriesList?.data ?? [])?.find(
                                (c: any) => c.countryId === selected
                              )?.name ?? 'Select Country'
                            }
                            error={errors?.country?.message as string}
                          />
                        )}
                      />
                    </div>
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