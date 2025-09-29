"use client";

import { useRef } from "react";
import { useAuthStore } from "@/store/authStore";
import Image from "next/image";

interface DesktopHeaderProps {
  onToggleSidebar: () => void;
  onSearchFocus: () => void;
  onNotificationsOpen: () => void;
  onProfileOpen: () => void;
  onThemeToggle: () => void;
  isLight: boolean;
}

export default function DesktopHeader({
  onToggleSidebar,
  onSearchFocus,
  onNotificationsOpen,
  onProfileOpen,
  onThemeToggle,
  isLight,
}: DesktopHeaderProps) {
  const searchRef = useRef<HTMLInputElement>(null);
  const { user } = useAuthStore();

  const handleSearchFocus = () => {
    searchRef.current?.focus();
    onSearchFocus();
  };

  return (
    <div className="hidden sm:flex items-center gap-4">
      <button
        onClick={onToggleSidebar}
        className="p-2 rounded-lg bg-gray-50 text-gray-700"
        aria-label="Toggle sidebar"
      >
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 6h16M4 12h16M4 18h16"
          />
        </svg>
      </button>

      <div className="flex-1">
        <div className="relative max-w-3xl">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <svg
              className="h-5 w-5 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
          <input
            ref={searchRef}
            type="text"
            placeholder="Search or type command..."
            className="block w-full pl-10 pr-16 py-2 border border-gray-200 rounded-xl text-gray-700 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            onClick={handleSearchFocus}
          />
          <div className="absolute inset-y-0 right-0 pr-2 flex items-center">
            <div className="px-2 py-1 rounded-lg border text-xs text-gray-500">
              ⌘ K
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3 ml-auto relative">
        <button
          onClick={onThemeToggle}
          className="w-9 h-9 rounded-full border flex items-center justify-center text-gray-700"
          aria-label="Toggle theme"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            viewBox="0 0 18 18"
            fill="none"
          >
            <path
              d="M5.2467 5.66825C5.2467 9.35105 8.2322 12.3365 11.915 12.3365C13.6685 12.3365 15.264 11.6597 16.4543 10.553C15.5839 13.856 12.5764 16.2916 8.99996 16.2916C4.74276 16.2916 1.29163 12.8405 1.29163 8.58329C1.29163 5.00689 3.72724 1.99935 7.03024 1.12891C5.92355 2.31927 5.2467 3.91471 5.2467 5.66825Z"
              stroke="#667085"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        <div className="relative">
          <button
            onClick={onNotificationsOpen}
            className="w-9 h-9 rounded-full border flex items-center justify-center text-gray-700"
            aria-label="Notifications"
          >
            <span className="absolute top-0 -right-0.5 block w-2 h-2 bg-orange-500 rounded-full"></span>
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

        <div className="relative">
          <button
            onClick={onProfileOpen}
            className="flex items-center gap-2"
          >
            <div className="w-9 h-9 rounded-full overflow-hidden border">
              {typeof user === "object" &&
              user !== null &&
              "image" in user &&
              typeof user.image === "string" &&
              user.image ? (
                <img
                  src={user.image}
                  alt="avatar"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-gray-200 flex items-center justify-center text-sm text-gray-600">
                  {(user?.name || "U").slice(0, 1)}
                </div>
              )}
            </div>
            <span className="text-sm text-gray-700 font-medium">
              {user?.name || "User"}
            </span>
            <svg
              className="w-4 h-4 text-gray-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
