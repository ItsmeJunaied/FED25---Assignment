"use client";

import { ProgressRing } from "./ChartComponents";

export default function MonthlyTargetCard() {
  return (
    <div className="lg:col-span-1 lg:row-span-2  bg-[#F9FAFB]  rounded-3xl ">
      <div className="rounded-3xl bg-white p-6 ">
        <div className="flex items-center space-x-3 justify-between mb-2">
          <h3 className="text-lg font-semibold text-gray-900">
            Monthly Target
          </h3>

          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
          >
            <path
              d="M11.9941 6L12.0041 6M11.9941 18H12.0041M11.9941 12H12.0041"
              stroke="#667085"
              stroke-width="3.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </div>
        <p className="text-sm text-gray-500 mb-4">
          Target you've set for each month
        </p>

        <div className="flex items-center justify-center mb-6">
          <ProgressRing percentage={75.55} size={160} />
        </div>

        <p className="text-[16px] text-[#667085] mb-6 text-center">
          You earn $3287 today, it&apos;s higher than last month. Keep up your good
          work!
        </p>
      </div>

      <div className="bg-[#F9FAFB] flex flex-row justify-center gap-10 rounded-b-3xl p-4">
        <div className="flex flex-col justify-between items-center gap-2">
          <span className="text-[#667085] text-[14px]">Target</span>
          <span className="text-black text-[18px] font-bold flex flex-row gap-1 items-center ">
            <p>$1.5K</p>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
            >
              <path
                d="M7.9974 13.3339L7.9974 2.66632M4 9.3365L7.99987 13.3338L12 9.3365"
                stroke="#344054"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </span>
        </div>
        <div className="flex flex-col justify-between items-center gap-2">
          <span className="text-[#667085] text-[14px]">Revenue</span>
          <span className="text-black text-[18px] font-bold flex flex-row gap-1 items-center ">
            <p>$1.5K</p>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
            >
              <path
                d="M7.9974 2.66602L7.9974 13.3336M4 6.66334L7.99987 2.66602L12 6.66334"
                stroke="#344054"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </span>
        </div>
        <div className="flex flex-col justify-between items-center   !gap-0">
          <span className="text-[#667085] text-[14px] ">Today</span>
          <span className="text-black text-[18px] font-bold flex flex-row gap-1 items-center ">
            <p>$1.5K</p>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
            >
              <path
                d="M7.9974 2.66602L7.9974 13.3336M4 6.66334L7.99987 2.66602L12 6.66334"
                stroke="#344054"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </span>
        </div>
      </div>
    </div>
  );
}
