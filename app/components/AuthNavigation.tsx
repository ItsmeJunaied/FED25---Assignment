'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function AuthNavigation() {
  const pathname = usePathname();
  const isLogin = pathname === '/auth/login';
  const isRegister = pathname === '/auth/register';

  return (
    <div className="mb-8">
      <div className="flex items-center justify-center space-x-4">
        <Link
          href="/auth/login"
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            isLogin
              ? 'bg-primary text-white'
              : 'text-gray-600 hover:text-primary hover:bg-gray-50'
          }`}
        >
          Login
        </Link>
        <Link
          href="/auth/register"
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            isRegister
              ? 'bg-primary text-white'
              : 'text-gray-600 hover:text-primary hover:bg-gray-50'
          }`}
        >
          Register
        </Link>
      </div>
    </div>
  );
}
