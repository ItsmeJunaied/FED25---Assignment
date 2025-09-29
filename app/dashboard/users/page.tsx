'use client';

import { useState, useMemo, useEffect } from 'react';
import { useAuthStore } from '@/store/authStore';
import PrivateRoute from '@/app/components/PrivateRoute';
import DashboardSidebar from '@/app/components/DashboardSidebar';
import DashboardHeader from '@/app/components/DashboardHeader';
import UsersFilters from '@/app/components/users/UsersFilters';
import UsersTable from '@/app/components/users/UsersTable';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'customer';
  status: 'active' | 'inactive';
  joinDate: string;
  lastLogin: string;
  totalOrders: number;
  totalSpent: number;
}

export default function UsersPage() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>('');
  const { clearAuth } = useAuthStore();

  const handleLogout = () => {
    clearAuth();
    window.location.href = '/';
  };

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        const response = await fetch('/api/users');
        if (!response.ok) {
          throw new Error('Failed to fetch users');
        }
        const userData = await response.json();
        setUsers(userData);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  const filteredUsers = useMemo(() => {
    return users.filter(user => {
      const matchesSearch = 
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.id.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesRole = roleFilter === 'all' || user.role === roleFilter;
      const matchesStatus = statusFilter === 'all' || user.status === statusFilter;
      
      return matchesSearch && matchesRole && matchesStatus;
    });
  }, [users, searchTerm, roleFilter, statusFilter]);

  const getRoleBadge = (role: string, userId: string, email: string) => {
    const roleClasses = {
      admin: 'bg-purple-100 text-purple-800',
      customer: 'bg-blue-100 text-blue-800'
    };
    
    const isProtectedAdmin = email === 'admin@example.com';
    
    return (
      <div className="flex items-center gap-2">
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${roleClasses[role as keyof typeof roleClasses]}`}>
          {role.charAt(0).toUpperCase() + role.slice(1)}
          {isProtectedAdmin && (
            <span className="ml-1 text-xs" title="Protected admin account">🔒</span>
          )}
        </span>
        {!isProtectedAdmin && (
          <button
            onClick={() => handleRoleToggle(userId, role)}
            className="text-xs text-blue-600 hover:text-blue-800 underline"
            title={`Change to ${role === 'admin' ? 'Customer' : 'Admin'}`}
          >
            Toggle
          </button>
        )}
      </div>
    );
  };

  const getStatusBadge = (status: string) => {
    const statusClasses = {
      active: 'bg-green-100 text-green-800',
      inactive: 'bg-red-100 text-red-800'
    };
    
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusClasses[status as keyof typeof statusClasses]}`}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const handleRoleToggle = async (userId: string, currentRole: string) => {
    const newRole = currentRole === 'admin' ? 'customer' : 'admin';
    
    try {
      const response = await fetch(`/api/users/${userId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ role: newRole }),
      });

      if (response.ok) {
        const fetchUsers = async () => {
          try {
            const response = await fetch('/api/users');
            if (response.ok) {
              const userData = await response.json();
              setUsers(userData);
            }
          } catch (err) {
            setError(err instanceof Error ? err.message : 'An error occurred');
          }
        };
        fetchUsers();
      } else {
        setError('Failed to update user role');
      }
    } catch (error) {
      setError('Failed to update user role');
    }
  };

  return (
    <PrivateRoute>
      <div className="min-h-screen bg-gray-50">
        <DashboardSidebar 
          collapsed={sidebarCollapsed} 
          onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
          activeItem="users"
          onLogout={handleLogout}
        />
        <div className={`transition-all duration-300 overflow-x-hidden ${sidebarCollapsed ? 'ml-0' : 'sm:ml-64 ml-0'}`}>
          <DashboardHeader onToggleSidebar={() => setSidebarCollapsed(!sidebarCollapsed)} />
          <main className="p-6">
            <div className="space-y-6">

              <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-3 lg:gap-0">
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">Users Management</h1>
                  <p className="text-gray-600 mt-1">Manage and monitor user accounts</p>
                </div>
                <div className="text-sm text-gray-500">
                  Total Users: {filteredUsers.length}
                </div>
              </div>



              <UsersFilters
                searchTerm={searchTerm}
                roleFilter={roleFilter}
                statusFilter={statusFilter}
                onSearchChange={setSearchTerm}
                onRoleChange={setRoleFilter}
                onStatusChange={setStatusFilter}
              />

              <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-200">
                  <h3 className="text-lg font-medium text-gray-900">Users ({filteredUsers.length})</h3>
                </div>

                {loading && (
                  <div className="text-center py-12">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
                    <div className="text-gray-500">Loading users...</div>
                  </div>
                )}

                {error && (
                  <div className="text-center py-12">
                    <div className="text-red-500 text-lg mb-2">Error loading users</div>
                    <div className="text-gray-500">{error}</div>
                  </div>
                )}

                {!loading && !error && (
                  <UsersTable
                    users={filteredUsers}
                    getRoleBadge={getRoleBadge}
                    getStatusBadge={getStatusBadge}
                    formatDate={formatDate}
                    formatCurrency={formatCurrency}
                  />
                )}
              </div>
            </div>
          </main>
        </div>
      </div>
    </PrivateRoute>
  );
}
