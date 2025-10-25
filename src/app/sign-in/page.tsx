import SignInForm from './sign-in-form';
import AuthWrapper from './auth-wrapper';
import { metaObject } from '@/config/site.config';

export const metadata = {
  ...metaObject('Sign In'),
};

export default function SignIn() {
  return (
    <AuthWrapper
      title={
        <>
          <span className="bg-gradient-to-r from-[#175cff] to-[#267871] bg-clip-text text-transparent">
            Welcome Back!
          </span>{' '}
          Stay signed in and see your business progress.
        </>
      }
    >
      <SignInForm />
    </AuthWrapper>
  );
}
