'use client';

import { BarChart } from './ChartComponents';

export default function ChartCards() {
  const monthlyData = [
    { month: 'Jan', value: 200 },
    { month: 'Feb', value: 400 },
    { month: 'Mar', value: 600 },
    { month: 'Apr', value: 300 },
    { month: 'May', value: 500 },
    { month: 'Jun', value: 700 },
    { month: 'Jul', value: 400 },
    { month: 'Aug', value: 600 },
    { month: 'Sep', value: 800 },
    { month: 'Oct', value: 500 },
    { month: 'Nov', value: 300 },
    { month: 'Dec', value: 400 },
  ];

  const maxValue = Math.max(...monthlyData.map(d => d.value));

  return (
    <>
      <div className="lg:col-span-2 bg-white rounded-xl p-6 shadow-sm">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Monthly Sales</h3>
        
        <div className="-mx-2 sm:mx-0 overflow-x-auto">
          <div className="h-64 min-w-[700px] sm:min-w-0 px-2">
            <BarChart 
              data={monthlyData.map(d => d.value)}
              labels={monthlyData.map(d => d.month)}
              highlightIndex={monthlyData.findIndex(d => d.month === 'Mar')}
            />
          </div>
        </div>
      </div>

      
    </>
  );
}
