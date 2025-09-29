'use client';

import Link from "next/link";

export default function FooterBottom() {
  return (
    <div className="bg-white border-t border-gray-200 py-6 lg:py-0">
      <div className="px-[var(--Spacing-28,112px)] py-[var(--Spacing-5,20px)]">
        <div className="flex flex-col-reverse lg:flex-row justify-between items-center space-y-2 sm:space-y-0 gap-4">
          {/* Copyright */}
          <div className="text-gray-500 text-sm">
            © Copyright 2025 - TailGrids.
          </div>
          
          {/* Policy Links */}
          <div className="flex lg:flex-row flex-col gap-6 items-center">
            <Link href="#" className="text-gray-500 text-[16px] hover:text-primary transition-colors">
              Refund Policy
            </Link>
            <Link href="#" className="text-gray-500 text-[16px] hover:text-primary transition-colors">
              Terms of Services
            </Link>
            <Link href="#" className="text-gray-500 text-[16px] hover:text-primary transition-colors">
              Shipping policy
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
