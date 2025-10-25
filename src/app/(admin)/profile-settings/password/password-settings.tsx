'use client';

import { useState } from 'react';
import { SubmitHandler, Controller } from 'react-hook-form';
import { Form } from '@/components/ui/form';
import { Button } from '@/components/ui/button';
import { Password } from '@/components/ui/password';
import HorizontalFormBlockWrapper from './horiozontal-block';
import {
  passwordFormSchema,
  PasswordFormTypes,
} from '@/utils/validators/password-settings.schema';
import toast from 'react-hot-toast';
import { Loader } from '@/components/ui/loader';
import {
  useGetProfileDetailsQuery,
  usePasswordChangeMutation,
} from '@/services/admin-account';
import { pageSidesPadding } from '@/config/constants';
import { ProfileHeader } from '../profile-header';

export default function PasswordSettingsView({
  settings,
}: {
  settings?: PasswordFormTypes;
}) {
  const [reset, setReset] = useState({});
  const [changePassword, result] = usePasswordChangeMutation({});

  const { data: userData } = useGetProfileDetailsQuery({});

  const onSubmit: SubmitHandler<PasswordFormTypes> = async (data) => {
    try {
      const payload = {
        currentPassword: data.currentPassword,
        password: data.newPassword,
        confirmPassword: data.confirmedPassword,
      };
      const res = await changePassword(payload)?.unwrap();
      toast?.success(res?.message);
      setReset({
        currentPassword: '',
        newPassword: '',
        confirmedPassword: '',
      });
    } catch (error: any) {
      toast?.error(error?.data?.message);
    }
  };

  return (
    <>
      <Form<PasswordFormTypes>
        validationSchema={passwordFormSchema}
        resetValues={reset}
        onSubmit={onSubmit}
        useFormProps={{
          mode: 'onChange',
          defaultValues: {
            ...settings,
          },
        }}
      >
        {({ register, control, formState: { errors }, getValues }) => {
          return (
            <>
              <ProfileHeader
                profileAvatar={userData?.data?.profileAvatar}
                title={
                  userData?.data?.firstName
                    ? userData?.data?.firstName + ' ' + userData?.data?.lastName
                    : userData?.data?.email
                }
                description="Update your password"
              ></ProfileHeader>
              <div
                className={`mx-auto w-full max-w-screen-2xl ${pageSidesPadding}`}
              >
                <HorizontalFormBlockWrapper
                  title="Current Password"
                  titleClassName="text-base font-medium"
                >
                  <Password
                    {...register('currentPassword')}
                    placeholder="Enter your password"
                    error={errors.currentPassword?.message}
                  />
                </HorizontalFormBlockWrapper>

                <HorizontalFormBlockWrapper
                  title="New Password"
                  titleClassName="text-base font-medium"
                >
                  <Controller
                    control={control}
                    name="newPassword"
                    render={({ field: { onChange, value } }) => (
                      <Password
                        placeholder="Enter your password"
                        helperText={
                          getValues().newPassword.length < 8 &&
                          'Your new password must be atleast 8 characters'
                        }
                        value={value}
                        onChange={onChange}
                        error={errors.newPassword?.message}
                      />
                    )}
                  />
                </HorizontalFormBlockWrapper>

                <HorizontalFormBlockWrapper
                  title="Confirm New Password"
                  titleClassName="text-base font-medium"
                >
                  <Controller
                    control={control}
                    name="confirmedPassword"
                    render={({ field: { onChange, value } }) => (
                      <Password
                        placeholder="Enter your password"
                        onChange={onChange}
                        value={value}
                        error={errors.confirmedPassword?.message}
                      />
                    )}
                  />
                </HorizontalFormBlockWrapper>

                <div className="mt-6 flex w-auto items-center justify-end gap-3">
                  <Button
                    type="submit"
                    variant="solid"
                    className="dark:bg-gray-100 dark:text-white"
                    disabled={result?.isLoading}
                  >
                    {result?.isLoading ? (
                      <Loader className="justify-center  " size="lg" />
                    ) : (
                      'Update Password'
                    )}
                  </Button>
                </div>
              </div>
            </>
          );
        }}
      </Form>
    </>
  );
}
