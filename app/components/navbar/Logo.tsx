'use client';

import Image from 'next/image';

interface LogoProps {
  className?: string;
  width?: number;
  height?: number;
}

export default function Logo({ 
  className = "h-7 w-auto", 
  width = 120, 
  height = 40 
}: LogoProps) {
  return (
    <div className="flex items-center">
      <Image
        src="/image/logo/logo_pimjo.png"
        alt="PIMJO Logo"
        width={width}
        height={height}
        className={className}
      />
    </div>
  );
}
