'use client';
import toast, { Toaster } from 'react-hot-toast';
import { SubmitHandler } from 'react-hook-form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Password } from '@/components/ui/password';
import { useMedia } from '@/hooks/use-media';
import { Form } from '@/components/ui/form';
import { loginSchema, LoginSchema } from '@/utils/validators/login.schema';
import { appRoutes } from '@/config/routes';
import { Loader } from '@/components/ui/loader';
import { useLoginMutation } from '@/services/auth/index';
import { useRouter } from 'next/navigation';
// import useAuth from '@/hooks/useAuth';
import { Switch } from '@/components/ui/switch';

const initialValues: LoginSchema = {
  email: '',
  password: '',
  rememberMe: true,
};

export default function SignInForm() {
  const router = useRouter();
  const isMedium = useMedia('(max-width: 1200px)', false);

  const [loginUser, result] = useLoginMutation();
  // const { login } = useAuth();

  const onSubmit: SubmitHandler<LoginSchema> = async (data) => {
    try {
      const response: any = await loginUser(data)?.unwrap();
      if (!response?.data?.error) {
        // login(response);
        toast?.success(response?.message);
        router?.push(`${appRoutes?.verifyOtp}?email=${data?.email}`);
      }
    } catch (error: any) {
      toast?.error(
        (error?.data?.message || error?.message) ??
          'something went wrong, please try again'
      );
    }
  };

  return (
    <>
      <Form<LoginSchema>
        validationSchema={loginSchema}
        onSubmit={onSubmit}
        useFormProps={{
          mode: 'onChange',
          defaultValues: initialValues,
        }}
      >
        {({ register, formState: { errors } }) => (
          <div className="space-y-5 lg:space-y-6">
            <Input
              type="email"
              size={isMedium ? 'lg' : 'xl'}
              label="Email"
              placeholder="Enter your email"
              className="[&>label>span]:font-medium"
              {...register('email')}
              error={errors.email?.message}
            />
            <Password
              label="Password"
              placeholder="Enter your password"
              size={isMedium ? 'lg' : 'xl'}
              className="[&>label>span]:font-medium"
              {...register('password')}
              error={errors?.password?.message}
            />
            <Switch
              variant="active"
              label="Remember Me"
              {...register('rememberMe')}
            />
            <Button
              className="w-full"
              type="submit"
              size={isMedium ? 'lg' : 'xl'}
              disabled={result?.isLoading}
            >
              {result?.isLoading ? (
                <Loader className="justify-center  " size="lg" />
              ) : (
                'Sign In'
              )}
            </Button>
          </div>
        )}
      </Form>
      <Toaster />
    </>
  );
}
