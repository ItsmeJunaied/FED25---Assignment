"use client";

import { useRef, useEffect } from "react";

interface NotificationsDropdownProps {
  isOpen: boolean;
  onClose: () => void;
}

const notifications = [
  {
    id: 1,
    name: "Terry Franci",
    message: "requests permission to change Project - Nganter App",
    context: "Project",
    time: "5 min ago",
    avatar: "/api/placeholder/40/40",
    status: "online",
  },
  {
    id: 2,
    name: "Alena Franci",
    message: "requests permission to change Project - Nganter App",
    context: "Project",
    time: "8 min ago",
    avatar: "/api/placeholder/40/40",
    status: "online",
  },
  {
    id: 3,
    name: "Jocelyn Kenter",
    message: "requests permission to change Project - Nganter App",
    context: "Project",
    time: "15 min ago",
    avatar: "/api/placeholder/40/40",
    status: "online",
  },
  {
    id: 4,
    name: "Brandon Philips",
    message: "requests permission to change Project - Nganter App",
    context: "Project",
    time: "1 hr ago",
    avatar: "/api/placeholder/40/40",
    status: "offline",
  },
];

export default function NotificationsDropdown({
  isOpen,
  onClose,
}: NotificationsDropdownProps) {
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="relative">
      <div 
        ref={dropdownRef}
        className="absolute right-4 sm:right-6 mt-2 w-80 bg-white rounded-lg shadow-lg border z-50"
      >
        <div className="flex items-center justify-between p-4 border-b">
          <h3 className="text-lg font-semibold text-gray-900">
            Notifications
          </h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
            aria-label="Close"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="18"
              viewBox="0 0 16 18"
              fill="none"
            >
              <path
                d="M7.86088 0.875814V2.12581M7.86088 2.12581C10.9675 2.12581 13.4859 4.64421 13.4859 7.75081V13.7925H2.23588V7.75081C2.23588 4.64421 4.75428 2.12581 7.86088 2.12581ZM6.61088 16.2919H9.11088M1.19421 13.7925H14.5275"
                stroke="#667085"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
        <div className="max-h-96 overflow-y-auto">
          {notifications.map((n, i) => (
            <div
              key={n.id}
              className={`p-4 border-b border-gray-100 ${
                i < 2 ? "bg-gray-50" : "bg-white"
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center text-sm text-gray-600">
                  {n.name
                    .split(" ")
                    .map((s) => s[0])
                    .join("")}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">
                    {n.name}
                  </p>
                  <p className="text-sm text-gray-600 mt-1">{n.message}</p>
                  <div className="flex items-center gap-1 text-xs text-gray-500 mt-1">
                    <span>{n.context}</span>
                    <span>•</span>
                    <span>{n.time}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
