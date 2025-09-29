"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

type OrderStatus =
  | "pending"
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled";

interface ApiOrder {
  id: string;
  customerName: string;
  customerEmail: string;
  product: string;
  category?: string;
  variants?: string;
  imageSrc?: string;
  quantity: number;
  price: number;
  status: OrderStatus;
  orderDate: string;
  paymentMethod: string;
}

function statusToColor(status: OrderStatus): string {
  if (status === "delivered") return "text-green-600";
  if (status === "shipped") return "text-blue-600";
  if (status === "processing") return "text-orange-600";
  if (status === "pending") return "text-yellow-600";
  return "text-red-600";
}

function statusBg(status: OrderStatus): string {
  if (status === "delivered") return "bg-green-50";
  if (status === "shipped") return "bg-blue-50";
  if (status === "processing") return "bg-orange-50";
  if (status === "pending") return "bg-yellow-50";
  return "bg-red-50";
}

function productImage(product: string): string {
  const key = product.toLowerCase();
  if (key.includes("macbook")) return "/image/order/Macbook_pro.jpg";
  if (key.includes("apple watch")) return "/image/order/Apple_Watch_Ultra.jpg";
  if (key.includes("ipad pro")) return "/image/order/iPad_Pro_3rd_Gen.jpg";
  if (key.includes("iphone 15")) return "/image/order/iPhone_15_Pro_Max.jpg";
  if (key.includes("airpods")) return "/image/order/Airpods_Pro_2nd_Gen.jpg";
  if (key.includes("watch")) return "/image/order/Apple_Watch_Ultra.jpg";
  if (key.includes("laptop") || key.includes("mac"))
    return "/image/order/Macbook_pro.jpg";
  if (key.includes("phone") || key.includes("iphone"))
    return "/image/order/iPhone_15_Pro_Max.jpg";
  if (key.includes("ipad") || key.includes("tablet"))
    return "/image/order/iPad_Pro_3rd_Gen.jpg";
  return "/image/order/default.png";
}

export default function DataTableCards() {
  const [orders, setOrders] = useState<ApiOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState<OrderStatus | "all">("all");
  const [showFilter, setShowFilter] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        const res = await fetch("/api/orders");
        const data: ApiOrder[] = await res.json();
        setOrders(data.slice(0, 5));
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const filtered = useMemo(() => {
    if (statusFilter === "all") return orders;
    return orders.filter((o) => o.status === statusFilter);
  }, [orders, statusFilter]);

  return (
    <>
      <div className="lg:col-span-1 bg-white rounded-xl p-6 shadow-sm">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          Customers Demographic
        </h3>
        <p className="text-sm text-gray-500 mb-6">
          Number of customer based on country
        </p>

        <div className="mb-6">
          <div className="w-fit h-fit bg-[#F9FAFB] border-[1px] border-[#E4E7EC] rounded-2xl flex items-center justify-center relative">
            <Image
              src="/map.png"
              alt="Customer Demographic"
              width={500}
              height={200}
              quality={100}
              className="object-contain"
              priority
            />
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-6 h-4 rounded-sm flex items-center justify-center">
                <Image src="/US.png" alt="USA" width={30} height={30} />
              </div>
              <div className=" flex flex-col flex-start">
                <p className="text-sm font-medium text-gray-900">USA</p>
                <span className="text-sm text-gray-500">2,379 Customers</span>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                <div className="w-3/4 h-full bg-blue-600 rounded-full"></div>
              </div>
              <span className="text-sm font-medium text-gray-900">79%</span>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-6 h-4 rounded-sm flex items-center justify-center">
                <Image src="/FR.svg" alt="France" width={24} height={24} />
              </div>
              <div className=" flex flex-col flex-start">
                <p className="text-sm font-medium text-gray-900">France</p>
                <span className="text-sm text-gray-500">589 Customers</span>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                <div className="w-1/4 h-full bg-blue-600 rounded-full"></div>
              </div>
              <span className="text-sm font-medium text-gray-900">23%</span>
            </div>
          </div>
        </div>
      </div>

      <div className="lg:col-span-2 bg-white rounded-xl p-6 shadow-sm">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between mb-6 gap-3 lg:gap-0">
          <h3 className="text-base lg:text-lg font-semibold text-gray-900">Recent Orders</h3>
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setShowFilter((v) => !v)}
              className="flex items-center space-x-2 px-3 py-2 text-sm text-[#1D2939] bg-[#F9FAFB] border border-[#D0D5DD] rounded-xl shadow-sm hover:bg-gray-50"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="16"
                viewBox="0 0 18 16"
                fill="none"
              >
                <path
                  d="M13.6533 3.90421C13.6533 2.48439 12.5023 1.33337 11.0825 1.33337C9.66269 1.33337 8.5117 2.48439 8.51168 3.90421M13.6533 3.90421C13.6533 5.32404 12.5023 6.47504 11.0825 6.47504C9.66268 6.47504 8.51168 5.32404 8.51168 3.90421M13.6533 3.90421L16.7083 3.90417M8.51168 3.90421L1.29163 3.90417M4.34658 12.0959C4.34658 10.676 5.49758 9.52504 6.91741 9.52504C8.33724 9.52504 9.48824 10.676 9.48824 12.0959M4.34658 12.0959C4.34658 13.5157 5.49758 14.6667 6.91741 14.6667C8.33724 14.6667 9.48824 13.5157 9.48824 12.0959M4.34658 12.0959L1.29163 12.0958M9.48824 12.0959L16.7083 12.0958"
                  stroke="#344054"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
              <span>Filter</span>
            </button>
            <Link
              href="/dashboard/orders"
              className="text-sm text-[#1D2939] hover:text-[#172B4D] font-medium px-3 py-2 bg-[#F9FAFB] border border-[#D0D5DD] rounded-xl shadow-sm"
            >
              See all
            </Link>
          </div>
        </div>
        {showFilter && (
          <div className="mb-4 flex gap-2">
            {(
              [
                "all",
                "pending",
                "processing",
                "shipped",
                "delivered",
                "cancelled",
              ] as const
            ).map((s) => (
              <button
                key={s}
                onClick={() => setStatusFilter(s)}
                className={`px-3 py-1 rounded-lg text-sm border ${
                  statusFilter === s
                    ? "bg-[#EEF2FF] text-[#1D4ED8] border-[#C7D2FE]"
                    : "text-[#667085] bg-white"
                }`}
              >
                {s.charAt(0).toUpperCase() + s.slice(1)}
              </button>
            ))}
          </div>
        )}

        {/* Header */}
        <div className="hidden md:grid grid-cols-12 gap-4 px-3 py-4 text-xs text-[#667085] border-b border-t border-[#E4E7EC]">
          <div className="col-span-5">Products</div>
          <div className="col-span-3">Category</div>
          <div className="col-span-2 ">Price</div>
          <div className="col-span-2 ">Status</div>
        </div>

        <div className="overflow-x-auto">
          <div className="min-w-[640px] divide-y divide-[#E4E7EC]">
            {loading ? (
              <div className="h-24 bg-gray-100 rounded-lg" />
            ) : (
              filtered.map((order) => (
                <div
                  key={order.id}
                  className="grid grid-cols-12 gap-4 items-center py-3"
                >
                  <div className="col-span-5 flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 bg-gray-200 rounded-lg flex items-center justify-center">
                      <img
                        src={order.imageSrc || productImage(order.product)}
                        alt={order.product}
                        className="w-10 h-10 object-cover rounded"
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <h4 className="text-sm font-medium text-gray-900 truncate">
                          {order.product}
                        </h4>
                      </div>
                      <p className="text-xs text-[#667085] truncate">
                        {order.variants ||
                          `${order.quantity} variant${
                            order.quantity > 1 ? "s" : ""
                          }`}
                      </p>
                    </div>
                  </div>
                  <div className="col-span-3">
                    <div className="text-sm  text-[#667085]">
                      {order.category || "-"}
                    </div>
                  </div>
                  <div className="col-span-2 text-start">
                    <div className="text-sm  text-[#667085]">
                      ${order.price.toFixed(2)}
                    </div>
                  </div>
                  <div className="col-span-2 text-right flex justify-start w-full">
                    <div
                      className={`text-xs font-medium rounded-full w-fit px-2 py-1 ${statusBg(
                        order.status
                      )} ${statusToColor(order.status)} opacity-80`}
                    >
                      <p>{order.status}</p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </>
  );
}
