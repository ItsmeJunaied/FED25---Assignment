'use client';

import { useState, useMemo } from 'react';
import { useAuthStore } from '@/store/authStore';
import PrivateRoute from '@/app/components/PrivateRoute';
import DashboardSidebar from '@/app/components/DashboardSidebar';
import DashboardHeader from '@/app/components/DashboardHeader';
import { mockOrders, Order } from '@/lib/mockData';
import OrdersFilters from '@/app/components/orders/OrdersFilters';
import OrdersTable from '@/app/components/orders/OrdersTable';

export default function OrdersPage() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [paymentFilter, setPaymentFilter] = useState<string>('all');
  const [dateFilter, setDateFilter] = useState<string>('all');
  const { clearAuth } = useAuthStore();

  const handleLogout = () => {
    clearAuth();
    window.location.href = '/';
  };

  const filteredOrders = useMemo(() => {
    return mockOrders.filter(order => {
      const statusMatch = statusFilter === 'all' || order.status === statusFilter;
      const paymentMatch = paymentFilter === 'all' || order.paymentMethod === paymentFilter;
      
      let dateMatch = true;
      if (dateFilter !== 'all') {
        const orderDate = new Date(order.orderDate);
        const now = new Date();
        const daysDiff = Math.floor((now.getTime() - orderDate.getTime()) / (1000 * 60 * 60 * 24));
        
        switch (dateFilter) {
          case 'today':
            dateMatch = daysDiff === 0;
            break;
          case 'week':
            dateMatch = daysDiff <= 7;
            break;
          case 'month':
            dateMatch = daysDiff <= 30;
            break;
          default:
            dateMatch = true;
        }
      }
      
      return statusMatch && paymentMatch && dateMatch;
    });
  }, [statusFilter, paymentFilter, dateFilter]);

  const getStatusBadge = (status: string) => {
    const statusClasses = {
      pending: 'bg-yellow-100 text-yellow-800',
      processing: 'bg-blue-100 text-blue-800',
      shipped: 'bg-purple-100 text-purple-800',
      delivered: 'bg-green-100 text-green-800',
      cancelled: 'bg-red-100 text-red-800'
    };
    
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusClasses[status as keyof typeof statusClasses]}`}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  return (
    <PrivateRoute>
      <div className="min-h-screen bg-gray-50">
        <DashboardSidebar 
          collapsed={sidebarCollapsed} 
          onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
          activeItem="orders"
          onLogout={handleLogout}
        />
        <div className={`transition-all duration-300 overflow-x-hidden ${sidebarCollapsed ? 'ml-0' : 'sm:ml-64 ml-0'}`}>
          <DashboardHeader onToggleSidebar={() => setSidebarCollapsed(!sidebarCollapsed)} />
          <main className="p-6">
            <div className="space-y-6">
              {/* Page Header */}
              <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-3 lg:gap-0">
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">Orders Management</h1>
                  <p className="text-gray-600 mt-1">Manage and track all customer orders</p>
                </div>
                <div className="text-sm text-gray-500">
                  Total Orders: {filteredOrders.length}
                </div>
              </div>

              {/* Filters */}
              <OrdersFilters
                statusFilter={statusFilter}
                paymentFilter={paymentFilter}
                dateFilter={dateFilter}
                onStatusChange={setStatusFilter}
                onPaymentChange={setPaymentFilter}
                onDateChange={setDateFilter}
              />

              {/* Orders Table */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-200">
                  <h3 className="text-lg font-medium text-gray-900">Orders ({filteredOrders.length})</h3>
                </div>
                <OrdersTable orders={filteredOrders} getStatusBadge={getStatusBadge} />
              </div>
            </div>
          </main>
        </div>
      </div>
    </PrivateRoute>
  );
}
