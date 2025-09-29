"use client";

import Image from "next/image";
import Link from "next/link";

interface DashboardSidebarProps {
  collapsed: boolean;
  onToggle: () => void;
  activeItem?: "dashboard" | "products" | "orders" | "users";
  onLogout: () => void;
}

export default function DashboardSidebar({
  collapsed,
  onToggle,
  activeItem = "dashboard",
  onLogout,
}: DashboardSidebarProps) {
  const itemClass = (isActive: boolean) => `${
    isActive ? "bg-blue-50 text-blue-600" : "text-gray-600 hover:bg-gray-100"
  } flex items-center px-3 py-2 rounded-lg transition-colors`;

  const iconClass = "w-5 h-5 mr-3";

  return (
    <aside
      className={`fixed left-0 top-0 h-full bg-white border-r border-gray-200 transition-transform duration-300 z-30 w-64 ${
        collapsed ? "-translate-x-full" : "translate-x-0"
      }`}
      aria-hidden={collapsed}
    >
      <div className="p-4 h-full flex flex-col">
        <div className="flex items-center justify-between mb-8">
          <Image src="/image/logo/logo_pimjo.png" alt="PIMJO" width={100} height={100} />
          <button
            onClick={onToggle}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors sm:hidden"
            aria-label="Close sidebar"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="space-y-2 flex-1 overflow-y-auto">
          <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">Menu</div>

          <nav className="space-y-1">
            <Link href="/dashboard" className={itemClass(activeItem === "dashboard")}>
              <svg className={iconClass} fill="currentColor" viewBox="0 0 20 20">
                <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
              </svg>
              <span className="font-medium">Dashboard</span>
            </Link>

            <Link href="/products" className={itemClass(activeItem === "products")}>
              <svg className={iconClass} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
              <span className="font-medium">Products</span>
            </Link>

            <Link href="/dashboard/orders" className={itemClass(activeItem === "orders")}>
              <svg className={iconClass} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
              </svg>
              <span className="font-medium">Orders</span>
            </Link>

            <Link href="/dashboard/users" className={itemClass(activeItem === "users")}>
              <svg className={iconClass} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
              </svg>
              <span className="font-medium">Users</span>
            </Link>
          </nav>
        </div>


      </div>
    </aside>
  );
}
