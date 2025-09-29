'use client';

import Image from 'next/image';

export default function SaleSection() {
  return (
    <section className="bg-white lg:p-[var(--Spacing-11,44px)] p-[16px]">
      <div className="">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="bg-gray-50 rounded-lg h-[467px]   flex items-center justify-center relative overflow-hidden">
            <div className="relative w-full h-[467px] flex items-center justify-center">
              <Image
                src="/image/Sale_bagImages/Bag1.png"
                alt="Light Blue Handbag"
                fill
                className="object-cover"
              />
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-8 flex flex-col items-center justify-center text-center">
            <h2 className="text-3xl lg:text-4xl  text-gray-900 mb-4">
              Don&apos;t Miss Out
            </h2>
            <div className="text-5xl lg:text-6xl text-gray-900 mb-6">
              50% OFF
            </div>
            <p className="text-lg text-gray-600 mb-8 max-w-md leading-relaxed">
              Get 50% Off - Limited Time Only Refresh your wardrobe with modern essentials.
            </p>
            <button className="bg-primary text-white px-6 py-2 rounded-lg  text-lg hover:opacity-90 transition-colors">
              Shop now
            </button>
          </div>

          <div className="bg-gray-50 rounded-lg h-[467px]   flex items-center justify-center relative overflow-hidden">
            <div className="relative w-full h-[467px]  flex items-center justify-center">
              <Image
                src="/image/Sale_bagImages/Bag2.png"
                alt="Dark Red Handbag"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
