"use client";

import Image from "next/image";
import { useTranslation } from "react-i18next";
import { useCurrencyStore } from "@/store/currencyStore";

export default function Banner() {
  const { t } = useTranslation();
  const { convertPrice, formatPrice } = useCurrencyStore();
  
  const samsungPrice = convertPrice(899);
  const formattedPrice = formatPrice(samsungPrice);

  return (
    <div className="bg-white">
      <div className=" lg:p-[var(--Spacing-20,80px)] p-[16px]">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <div className="bg-gray-900 rounded-2xl lg:rounded-lg p-6 sm:p-8 lg:p-12 overflow-hidden h-full lg:h-[544px] flex flex-col lg:flex-row items-center gap-10 lg:gap-0">
              <div className="flex-1 flex flex-col justify-center text-center lg:text-left w-full lg:w-1/2">
                <div className="text-gray-300 text-sm font-medium mb-3">
                  SAMSUNG
                </div>
                <h1 className=" text-[28px] lg:text-[36px] font-bold text-white mb-4 sm:mb-6 leading-tight">
                  Galaxy S24 Ultra 5G
                </h1>
                <p className="text-[#9CA3AF] lg:text-base text-[16px] mb-6 sm:mb-8 max-w-lg leading-relaxed mx-auto lg:mx-0">
                  Galaxy AI is here | Pro-grade camera, seamless 5G, and
                  revolutionary AI - Redefine possibilities.
                </p>
                <button className="bg-gray-200 text-gray-800 lg:w-fit w-full px-4 sm:px-8 py-2  rounded-lg font-semibold hover:bg-gray-300 transition-colors text-sm sm:text-base  mx-auto lg:mx-0">
                  {t('shopNow')} {formattedPrice}
                </button>
              </div>

              <div className="flex-1 flex justify-center items-center lg:w-1/2  h-full">
                <div className="relative w-[306px] h-[314px] ">
                  <Image
                    src="/image/BannerImages/Banner_Img_Samsung.png"
                    alt="Samsung Galaxy S24 Ultra 5G"
                    fill
                    className=" w-[306px] h-[314px] object-contain"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>

          <div className=" flex flex-col gap-2 h-full">
            <div className="bg-gray-100 rounded-lg px-4 sm:px-6 py-4 lg:py-0 overflow-hidden lg:h-1/2 h-full flex items-center gap-10 lg:gap-0">
              <div className="flex-1 flex flex-col justify-center ">
                <div className="text-gray-600 text-sm font-medium mb-2">
                  XIAOMI
                </div>
                <h3 className="text-[20px] font-bold text-[#374151] mb-3 sm:mb-4">
                  Smart Security Home Camera
                </h3>
                <button className="bg-primary text-white px-4 sm:px-6 py-2 rounded-lg font-semibold hover:opacity-90 transition-colors text-sm w-fit lg:mt-0 mt-5">
                  {t('shopNow')}
                </button>
              </div>

              <div className="flex-1 flex justify-center items-center w-full h-full ">
                <div className="relative w-[126px] h-[190px] ">
                  <Image
                    src="/image/BannerImages/Banner_Img_cctv.png"
                    alt="Xiaomi Smart Security Home Camera"
                    fill
                    className="object-contain"
                  />
                </div>
              </div>
            </div>

            <div className="bg-gray-100 rounded-lg px-4 sm:px-6 py-4 lg:py-0 overflow-hidden lg:h-1/2 h-full flex items-center gap-10 lg:gap-0">
              <div className="flex-1 flex flex-col justify-center ">
                <div className="text-gray-600 text-sm font-medium mb-2">
                  REDMI
                </div>
                <h3 className="text-[20px] font-bold text-[#374151] mb-3 sm:mb-4">
                  Smart Watch 5 lite
                </h3>
                <button className="bg-primary text-white px-4 sm:px-6 py-2 rounded-lg font-semibold hover:opacity-90 transition-colors text-sm w-fit lg:mt-0 mt-5">
                  {t('shopNow')}
                </button>
              </div>

              <div className="flex-1 flex justify-center items-center w-[126px] h-[190px]  ">
                <div className="relative  w-[126px] h-[190px]  ">
                  <Image
                    src="/image/BannerImages/Banner_Img_watch.png"
                    alt="Redmi Smart Watch 5 lite"
                    fill
                    className="object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
