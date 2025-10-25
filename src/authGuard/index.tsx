import { useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import useAuth from '../hooks/useAuth';
import LoadingScreen from '@/components/loadingScreen';
import { adminRoutes, appRoutes } from '@/config/routes';

export default function AuthGuard({ children }: any) {
  const { isAuthenticated, isInitialized, user, logout }: any = useAuth();
  const { push } = useRouter();
  const pathname = usePathname();
  const [requestedLocation, setRequestedLocation] = useState<any>(null);

  useEffect(() => {
    if (requestedLocation && pathname !== requestedLocation) {
      setRequestedLocation(null);
      push(requestedLocation);
    }
  }, [pathname, push, requestedLocation]);

  if (!isInitialized) {
    return <LoadingScreen />;
  }
  const isPublicRoute = Object?.values(appRoutes)?.includes(pathname);
  if ((isAuthenticated && user?.role === 'admin') || isPublicRoute) {
    if (isAuthenticated && user?.role === 'admin' && isPublicRoute) {
      return push(adminRoutes?.dashboard);
    }
    return children;
  } else {
    logout?.();
    return push(appRoutes?.signIn);
  }
}
