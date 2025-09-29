'use client';

import { useState } from 'react';
import { useAuthStore } from '@/store/authStore';
import PrivateRoute from '@/app/components/PrivateRoute';
import DashboardSidebar from '@/app/components/DashboardSidebar';
import DashboardHeader from '@/app/components/DashboardHeader';
import KPICards from '@/app/components/KPICards';
import ChartCards from '@/app/components/ChartCards';
import DataTableCards from '@/app/components/DataTableCards';
import MonthlyTargetCard from '@/app/components/MonthlyTargetCard';
import StatisticsCard from '@/app/components/StatisticsCard';

export default function DashboardPage() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const { clearAuth } = useAuthStore();

  const handleLogout = () => {
    clearAuth();
    window.location.href = '/';
  };

  return (
    <PrivateRoute>
      <div className="min-h-screen bg-[#FFFFFF]">
        <DashboardSidebar 
          collapsed={sidebarCollapsed} 
          onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
          activeItem="dashboard"
          onLogout={handleLogout}
        />
        <div className={`transition-all duration-300 overflow-x-hidden ${sidebarCollapsed ? 'ml-0' : 'sm:ml-64 ml-0'}`}>
          <DashboardHeader onToggleSidebar={() => setSidebarCollapsed(!sidebarCollapsed)} />
          <main className="p-6 bg-blue-50 min-h-screen">
            <div className="grid grid-cols-1 lg:grid-cols-3 auto-rows-[auto] gap-6">
              <KPICards />
              <MonthlyTargetCard />
              <ChartCards />
              <StatisticsCard />
              <DataTableCards />
            </div>
          </main>
        </div>
      </div>
    </PrivateRoute>
  );
}
