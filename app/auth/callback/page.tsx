'use client';

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { useAuthStore } from '@/store/authStore';

export default function AuthCallbackPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const { setAuth } = useAuthStore();

  useEffect(() => {
    if (status === 'loading') return;

    if (session?.user) {
      setAuth({
        id: session.user.id || session.user.email || '1',
        email: session.user.email || '',
        name: session.user.name || session.user.email || 'User',
        role: (session.user as { role?: 'admin' | 'customer' }).role || 'customer'
      });

      router.push('/');
    } else {
      router.push('/auth/login');
    }
  }, [session, status, router, setAuth]);

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
        <p className="text-gray-600">Processing authentication...</p>
      </div>
    </div>
  );
}
