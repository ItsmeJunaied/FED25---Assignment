'use client';

import Link from 'next/link';
import { useTranslation } from 'react-i18next';

export default function DesktopNavigation() {
  const { t } = useTranslation();
  
  return (
    <div className="hidden md:flex items-center">
      <div className="flex items-center space-x-8">
        <Link
          href="#"
          className="text-gray-700 hover:text-gray-900 font-medium text-base"
        >
          Deals of the Week
          <span className="ml-2 bg-[#EF444426] text-[#EF4444] text-xs px-2 py-1 rounded-full font-medium">
            Hot
          </span>
        </Link>
        <Link
          href="#"
          className="text-gray-700 hover:text-gray-900 font-medium text-base"
        >
          New Arrivals
        </Link>
        <Link
          href="#"
          className="text-gray-700 hover:text-gray-900 font-medium text-base"
        >
          Men
        </Link>
        <Link
          href="#"
          className="text-gray-700 hover:text-gray-900 font-medium text-base"
        >
          Women
        </Link>
        <Link
          href="#"
          className="text-gray-700 hover:text-gray-900 font-medium text-base"
        >
          Kids
        </Link>
        <Link
          href="#"
          className="text-gray-700 hover:text-gray-900 font-medium flex items-center text-base"
        >
          Sale
          <span className="ml-2 bg-[#EFF6FF] text-[#1D4ED8] text-xs px-2 py-1 rounded-full font-medium">
            20% OFF
          </span>
        </Link>
      </div>
    </div>
  );
}
