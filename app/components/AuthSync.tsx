'use client';

import { useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useAuthStore } from '@/store/authStore';

export default function AuthSync() {
  const { data: session, status } = useSession();
  const { setAuth, clearAuth, setLoading } = useAuthStore();

  useEffect(() => {
    if (status === 'loading') {
      setLoading(true);
      return;
    }

    if (status === 'authenticated' && session?.user) {
      setAuth({
        id: (session.user as any).id || session.user.email || '1',
        email: session.user.email || '',
        name: session.user.name || session.user.email || 'User',
        role: (session.user as any).role || 'customer'
      });
    } else if (status === 'unauthenticated') {
      clearAuth();
    } else {
      setLoading(false);
    }
  }, [status, session, setAuth, clearAuth, setLoading]);

  return null; 
}
