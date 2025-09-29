'use client';

import { useMemo, useRef, useState } from 'react';
import { LineChart } from './ChartComponents';

type TabKey = 'overview' | 'sales' | 'revenue';

export default function StatisticsCard() {
  const [activeTab, setActiveTab] = useState<TabKey>('overview');
  const dateInputRef = useRef<HTMLInputElement>(null);
  const [showMobileDate, setShowMobileDate] = useState(false);
  const [dateValue, setDateValue] = useState('');

  const base = [700, 720, 740, 730, 760, 800, 760, 800, 840, 820, 840, 900];
  const secondary = [450, 480, 520, 510, 550, 580, 520, 560, 580, 570, 600, 630];

  const transformSeries = (src: number[], amplitude: number, phase: number) =>
    src.map((v, i) => {
      const t = (i / (src.length - 1)) * Math.PI;
      const delta = Math.sin(t + phase) * amplitude;
      const val = v + delta;
      return Math.max(0, Math.min(1000, Math.round(val)));
    });

  const dataForTab = useMemo(() => {
    if (activeTab === 'sales') return transformSeries(base, -140, 0);
    if (activeTab === 'revenue') return transformSeries(base, 140, 0);
    return base;
  }, [activeTab]);

  const secondaryForTab = useMemo(() => {
    if (activeTab === 'sales') return transformSeries(secondary, -100, Math.PI / 8);
    if (activeTab === 'revenue') return transformSeries(secondary, 100, Math.PI / 8);
    return secondary;
  }, [activeTab]);

  const labels = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

  return (
    <div className="lg:col-span-3 bg-white rounded-2xl p-6 shadow-sm">
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-3">
        <div>
          <h3 className="m-0 text-[18px] font-semibold text-[#101828]">Statistics</h3>
          <p className="m-0 text-sm text-[#667085]">Target you&apos;ve set for each month</p>
        </div>
        <div className="flex flex-row items-center gap-3 w-full lg:w-auto">
          <div className="flex rounded-xl bg-[#F2F4F7] p-1">
            <button onClick={() => setActiveTab('overview')} className={`px-3 py-1 rounded-lg text-sm ${activeTab==='overview' ? 'bg-white shadow text-[#101828]' : 'text-[#667085]'}`}>Overview</button>
            <button onClick={() => setActiveTab('sales')} className={`px-3 py-1 rounded-lg text-sm ${activeTab==='sales' ? 'bg-white shadow text-[#101828]' : 'text-[#667085]'}`}>Sales</button>
            <button onClick={() => setActiveTab('revenue')} className={`px-3 py-1 rounded-lg text-sm ${activeTab==='revenue' ? 'bg-white shadow text-[#101828]' : 'text-[#667085]'}`}>Revenue</button>
          </div>
          <div className="relative sm:hidden">
            <button
              type="button"
              className="w-9 h-9 inline-flex items-center justify-center rounded-lg bg-[#F2F4F7]"
              aria-label="Pick date"
              onClick={() => setShowMobileDate((v) => !v)}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path d="M13.6533 3.90421C13.6533 2.48439 12.5023 1.33337 11.0825 1.33337C9.66269 1.33337 8.5117 2.48439 8.51168 3.90421M13.6533 3.90421C13.6533 5.32404 12.5023 6.47504 11.0825 6.47504C9.66268 6.47504 8.51168 5.32404 8.51168 3.90421M13.6533 3.90421L16.7083 3.90417M8.51168 3.90421L1.29163 3.90417M4.34658 12.0959C4.34658 10.676 5.49758 9.52504 6.91741 9.52504C8.33724 9.52504 9.48824 10.676 9.48824 12.0959M4.34658 12.0959C4.34658 13.5157 5.49758 14.6667 6.91741 14.6667C8.33724 14.6667 9.48824 13.5157 9.48824 12.0959M4.34658 12.0959L1.29163 12.0958M9.48824 12.0959L16.7083 12.0958" stroke="#344054" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </button>
            {showMobileDate && (
              <div className="absolute right-0 mt-2 w-40 max-w-[calc(100vw-1rem)] bg-white rounded-xl shadow-lg p-2 z-10">
                <input
                  type="date"
                  value={dateValue}
                  onChange={(e) => setDateValue(e.target.value)}
                  className="px-3 py-2 rounded-lg text-sm text-[#344054]"
                  aria-label="Pick date"
                />
              </div>
            )}
          </div>
          <input
            ref={dateInputRef}
            type="date"
            className="hidden sm:block px-3 py-2 rounded-xl border text-sm text-[#344054]"
            aria-label="Pick date"
          />
        </div>
      </div>
      <div className="h-64 mt-6 overflow-x-auto">
        <div className="min-w-[640px] h-full">
          <LineChart data={dataForTab} secondaryData={secondaryForTab} labels={labels} />
        </div>
      </div>
    </div>
  );
}


