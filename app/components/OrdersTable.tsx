'use client';

import { useState, useEffect, useMemo } from 'react';

type OrderStatus = 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';

interface Order {
  id: string;
  product: string;
  category?: string;
  variants?: string;
  imageSrc?: string;
  quantity: number;
  price: number;
  status: OrderStatus;
  orderDate: string;
}

function statusTextColor(status: OrderStatus): string {
  if (status === 'delivered') return 'text-green-600';
  if (status === 'shipped') return 'text-blue-600';
  if (status === 'processing') return 'text-orange-600';
  if (status === 'pending') return 'text-yellow-600';
  return 'text-red-600';
}

function statusBg(status: OrderStatus): string {
  if (status === 'delivered') return 'bg-green-50';
  if (status === 'shipped') return 'bg-blue-50';
  if (status === 'processing') return 'bg-orange-50';
  if (status === 'pending') return 'bg-yellow-50';
  return 'bg-red-50';
}

function productImage(product: string): string {
  const key = product.toLowerCase();
  if (key.includes('macbook')) return '/image/order/Macbook_pro.jpg';
  if (key.includes('apple watch')) return '/image/order/Apple_Watch_Ultra.jpg';
  if (key.includes('ipad pro')) return '/image/order/iPad_Pro_3rd_Gen.jpg';
  if (key.includes('iphone 15')) return '/image/order/iPhone_15_Pro_Max.jpg';
  if (key.includes('airpods')) return '/image/order/Airpods_Pro_2nd_Gen.jpg';
  if (key.includes('watch')) return '/image/order/Apple_Watch_Ultra.jpg';
  if (key.includes('laptop') || key.includes('mac')) return '/image/order/Macbook_pro.jpg';
  if (key.includes('phone') || key.includes('iphone')) return '/image/order/iPhone_15_Pro_Max.jpg';
  if (key.includes('ipad') || key.includes('tablet')) return '/image/order/iPad_Pro_3rd_Gen.jpg';
  return '/image/order/default.png';
}

export default function OrdersTable() {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const itemsPerPage = 10;

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        const response = await fetch('/api/orders');
        const result: Order[] = await response.json();
        setOrders(result);
      } catch (_err) {
        setError('Failed to fetch orders');
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const filteredOrders = useMemo(() => {
    const term = searchTerm.toLowerCase();
    return orders.filter(order =>
      order.id.toLowerCase().includes(term) ||
      order.product.toLowerCase().includes(term) ||
      order.category?.toLowerCase().includes(term)
    );
  }, [orders, searchTerm]);

  const totalPages = Math.ceil(filteredOrders.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentOrders = filteredOrders.slice(startIndex, endIndex);

  const renderPagination = () => {
    const pages: (number | string)[] = [];
    const maxVisiblePages = 7;

    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1);
      if (currentPage > 4) pages.push('...');
      const start = Math.max(2, currentPage - 1);
      const end = Math.min(totalPages - 1, currentPage + 1);
      for (let i = start; i <= end; i++) if (!pages.includes(i)) pages.push(i);
      if (currentPage < totalPages - 3) pages.push('...');
      pages.push(totalPages);
    }

    return pages;
  };

  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="p-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-6">All Orders</h1>
          <div className="animate-pulse">
            <div className="h-10 bg-gray-200 rounded mb-4" />
            <div className="space-y-3">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-16 bg-gray-200 rounded" />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-red-100">
        <div className="p-6">
          <div className="text-center">
            <div className="text-red-600 mb-2">
              <svg className="w-12 h-12 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-1">Failed to Load Orders</h3>
            <p className="text-gray-600 mb-4">{error}</p>
            <button onClick={() => window.location.reload()} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">Try Again</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100">
      <div className="p-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">All Orders</h1>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div className="relative w-full sm:w-80">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              type="text"
              placeholder="Search orders..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Header */}
        <div className="hidden md:grid grid-cols-12 gap-4 px-3 py-3 text-xs text-[#667085] border-y border-[#E4E7EC]">
          <div className="col-span-5">Products</div>
          <div className="col-span-3">Category</div>
          <div className="col-span-2 text-right">Price</div>
          <div className="col-span-2 text-right">Status</div>
        </div>

        <div className="divide-y divide-[#E4E7EC]">
          {currentOrders.map((order) => (
            <div key={order.id} className="grid grid-cols-12 gap-4 items-center py-3">
              <div className="col-span-5 flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 bg-gray-200 rounded-lg flex items-center justify-center">
                  <img src={order.imageSrc || productImage(order.product)} alt={order.product} className="w-10 h-10 object-cover rounded" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h4 className="text-sm font-medium text-gray-900 truncate">{order.product}</h4>
                    <span className="text-xs text-gray-500">{order.variants || `${order.quantity} variant${order.quantity>1?'s':''}`}</span>
                  </div>
                  <p className="text-xs text-gray-500 truncate">{order.variants || `${order.quantity} variant${order.quantity>1?'s':''}`}</p>
                </div>
              </div>
              <div className="col-span-3">
                <div className="text-sm font-medium text-gray-900">{order.category || '-'}</div>
              </div>
              <div className="col-span-2 text-right">
                <div className="text-sm font-semibold text-gray-900">${order.price.toFixed(2)}</div>
              </div>
              <div className="col-span-2 text-right flex justify-end w-full">
                <div className={`text-xs font-medium rounded-full w-fit px-2 py-1 ${statusBg(order.status)} ${statusTextColor(order.status)} opacity-80`}>{order.status}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between mt-6">
          <div className="flex items-center">
            <button
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              ← Previous
            </button>
          </div>
          <div className="flex items-center space-x-1">
            {renderPagination().map((page, index) => (
              <button
                key={index}
                onClick={() => typeof page === 'number' && setCurrentPage(page)}
                disabled={page === '...'}
                className={`px-3 py-2 text-sm font-medium rounded-md ${
                  page === currentPage
                    ? 'bg-blue-600 text-white'
                    : page === '...'
                    ? 'text-gray-500 cursor-default'
                    : 'text-gray-700 bg-white border border-gray-300 hover:bg-gray-50'
                }`}
              >
                {page}
              </button>
            ))}
          </div>
          <div className="flex items-center">
            <button
              onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
