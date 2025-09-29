'use client';

import { useEffect, ReactNode } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';

interface PrivateRouteProps {
  children: ReactNode;
}

export default function PrivateRoute({ children }: PrivateRouteProps) {
  const { data: session, status } = useSession();
  const router = useRouter();
  const { isAuthenticated, user, isLoading, setAuth, clearAuth, setLoading } = useAuthStore();

  useEffect(() => {
    if (status === 'loading') {
      setLoading(true);
      return;
    }

    if (status === 'authenticated' && session?.user) {
      setAuth({
        id: session.user.id || session.user.email || '1',
        email: session.user.email || '',
        name: session.user.name || session.user.email || 'User',
        role: (session.user as { role?: 'admin' | 'customer' }).role || 'customer'
      });
    } else if (status === 'unauthenticated') {
      clearAuth();
      router.push('/auth/login');
    } else {
      setLoading(false);
    }
  }, [status, session, setAuth, clearAuth, setLoading, router]);

  if (isLoading || status === 'loading') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated || !user) {
    return null;
  }

  return <>{children}</>;
}
