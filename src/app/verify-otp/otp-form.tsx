'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { SubmitHandler } from 'react-hook-form';
import { Form } from '@/components/ui/form';
import { PinCode } from '@/components/ui/pin-code';
import toast, { Toaster } from 'react-hot-toast';
import { adminRoutes } from '@/config/routes';
import { Loader } from '@/components/ui/loader';
import useAuth from '@/hooks/useAuth';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  useResendOtpMutation,
  useVerifyUserAccountMutation,
} from '@/services/auth';
import { VerifyOtpSchema } from '@/utils/validators/resend.otp.schema';

type FormValues = {
  otp: string;
};

export default function OtpForm() {
  const router = useRouter();
  const emailParam = useSearchParams()?.get('email') ?? '';
  const [isResendOTP, setIsResendOTP] = useState(false);
  const [counter, setCounter] = useState(59);

  const [verifyUserAccount, result] = useVerifyUserAccountMutation();

  const [resendOTP, { isLoading: isResendOTPLoading }] = useResendOtpMutation();
  const { login } = useAuth();
  const onSubmit: SubmitHandler<VerifyOtpSchema> = async (data) => {
    const payload = {
      code: data.otp,
      email: emailParam,
    };
    try {
      if (!payload.code || !payload.email) {
        toast.error('Please Enter OTP');
        return;
      }
      const res = await verifyUserAccount(payload)?.unwrap();
      if (res?.data?.error === false || res?.statusCode === 200) {
        login(res);
        toast.success(res?.message);
        router.push(adminRoutes?.dashboard);
      }
    } catch (error: any) {
      toast.error(error?.data?.message ?? 'something went wrong!!!');
      setIsResendOTP(true);
    }
  };

  const handleResendOTP = async () => {
    try {
      const res = await resendOTP({ email: emailParam })?.unwrap();
      toast.success(res?.message ?? 'OTP sent successfully');
      setIsResendOTP(false);
    } catch (error: any) {
      setIsResendOTP(true);
      toast.error(error?.data?.message ?? 'something went wrong!!!');
    }
  };

  return (
    <>
      <Form<VerifyOtpSchema> onSubmit={onSubmit} className="w-full">
        {({ setValue }) => (
          <div className="space-y-5 lg:space-y-7">
            <PinCode
              type="number"
              length={6}
              variant="outline"
              setValue={(value: any) => setValue('otp', String(value))}
              color="info"
              size="lg"
            />
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <Button
                className="w-full text-base font-medium"
                size="xl"
                color="info"
                rounded="pill"
                variant="outline"
                onClick={handleResendOTP}
                disabled={!isResendOTP}
              >
                RESEND OTP
              </Button>
              <Button
                type="submit"
                className="w-full text-base font-medium"
                size="xl"
                color="info"
                rounded="pill"
                disabled={result?.isLoading}
              >
                {result?.isLoading ? (
                  <Loader className="justify-center  " size="lg" />
                ) : (
                  'VERIFY OTP'
                )}
              </Button>
            </div>
          </div>
        )}
      </Form>
      <Toaster />
    </>
  );
}
