'use client';

import { useState } from 'react';
import { useAuthStore } from '@/store/authStore';
import PrivateRoute from '@/app/components/PrivateRoute';
import DashboardSidebar from '@/app/components/DashboardSidebar';
import DashboardHeader from '@/app/components/DashboardHeader';
import ProductsTable from '@/app/components/ProductsTable';

export default function ProductsPage() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const { clearAuth } = useAuthStore();

  const handleLogout = () => {
    clearAuth();
    window.location.href = '/';
  };

  return (
    <PrivateRoute>
      <div className="min-h-screen bg-gray-50">
        <DashboardSidebar 
          collapsed={sidebarCollapsed} 
          onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
          activeItem="products"
          onLogout={handleLogout}
        />
        <div className={`transition-all duration-300 overflow-x-hidden ${sidebarCollapsed ? 'ml-0' : 'sm:ml-64 ml-0'}`}>
          <DashboardHeader onToggleSidebar={() => setSidebarCollapsed(!sidebarCollapsed)} />
          <main className="p-6">
            <ProductsTable />
          </main>
        </div>
      </div>
    </PrivateRoute>
  );
}
