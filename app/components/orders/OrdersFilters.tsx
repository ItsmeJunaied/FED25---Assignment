'use client';

interface OrdersFiltersProps {
  statusFilter: string;
  paymentFilter: string;
  dateFilter: string;
  onStatusChange: (value: string) => void;
  onPaymentChange: (value: string) => void;
  onDateChange: (value: string) => void;
}

export default function OrdersFilters({
  statusFilter,
  paymentFilter,
  dateFilter,
  onStatusChange,
  onPaymentChange,
  onDateChange,
}: OrdersFiltersProps) {
  return (
    <div className="">
      <div className="flex flex-col lg:flex-row justify-start gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
          <select
            value={statusFilter}
            onChange={(e) => onStatusChange(e.target.value)}
            className="lg:w-[300px] w-full px-3 py-2 border placeholder:text-gray-500 text-black border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="processing">Processing</option>
            <option value="shipped">Shipped</option>
            <option value="delivered">Delivered</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Payment Method</label>
          <select
            value={paymentFilter}
            onChange={(e) => onPaymentChange(e.target.value)}
            className="lg:w-[300px] w-full px-3 py-2 border placeholder:text-gray-500 text-black border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="all">All Payment Methods</option>
            <option value="Credit Card">Credit Card</option>
            <option value="PayPal">PayPal</option>
            <option value="Debit Card">Debit Card</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Date Range</label>
          <select
            value={dateFilter}
            onChange={(e) => onDateChange(e.target.value)}
            className="lg:w-[300px] w-full px-3 py-2 border placeholder:text-gray-500 text-black border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="all">All Time</option>
            <option value="today">Today</option>
            <option value="week">Last 7 Days</option>
            <option value="month">Last 30 Days</option>
          </select>
        </div>
      </div>
    </div>
  );
}


