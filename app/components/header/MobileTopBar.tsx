"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

interface MobileTopBarProps {
  onToggleSidebar: () => void;
  onSearchFocus: () => void;
  onNotificationsOpen: () => void;
  onProfileOpen: () => void;
  onThemeToggle: () => void;
}

export default function MobileTopBar({
  onToggleSidebar,
  onSearchFocus,
  onNotificationsOpen,
  onProfileOpen,
  onThemeToggle,
}: MobileTopBarProps) {
  const [showKebabMenu, setShowKebabMenu] = useState(false);
  const kebabRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        kebabRef.current &&
        !kebabRef.current.contains(event.target as Node)
      ) {
        setShowKebabMenu(false);
      }
    };

    if (showKebabMenu) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showKebabMenu]);

  return (
    <div className="flex items-center justify-between sm:hidden">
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

      <Link href="/dashboard" className="inline-flex items-center gap-1">
        <Image
          src="/image/logo/logo_pimjo.png"
          alt="PIMJO Logo"
          width={100}
          height={32}
          className="h-5 w-auto"
        />
      </Link>

      <div className="relative" ref={kebabRef}>
        <button
          onClick={() => setShowKebabMenu((v) => !v)}
          className="p-2 rounded-lg bg-gray-50 text-black"
          aria-label="Open menu"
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
              d="M6 12h.01M12 12h.01M18 12h.01"
            />
          </svg>
        </button>

        {showKebabMenu && (
          <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg border z-50 p-2">
            <button
              onClick={() => {
                setShowKebabMenu(false);
                onSearchFocus();
              }}
              className="w-full flex items-center gap-2 px-3 py-2 rounded hover:bg-gray-50 text-sm text-gray-700"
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
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
              Search
            </button>

            <button
              onClick={() => {
                setShowKebabMenu(false);
                onNotificationsOpen();
              }}
              className="w-full flex items-center gap-2 px-3 py-2 rounded hover:bg-gray-50 text-sm text-gray-700"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="18"
                viewBox="0 0 16 18"
                fill="none"
              >
                <path
                  d="M7.861 0.875814V2.12581M7.861 2.12581C10.9676 2.12581 13.486 4.64421 13.486 7.75081V13.7925H2.236V7.75081C2.236 4.64421 4.7544 2.12581 7.861 2.12581ZM6.611 16.2919H9.111M1.19434 13.7925H14.5277"
                  stroke="#667085"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
              Notifications
            </button>

            <button
              onClick={() => {
                onThemeToggle();
                setShowKebabMenu(false);
              }}
              className="w-full flex items-center gap-2 px-3 py-2 rounded hover:bg-gray-50 text-sm text-gray-700"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 18 18"
                fill="none"
              >
                <path
                  d="M5.24658 5.66825C5.24658 9.35105 8.23208 12.3365 11.9149 12.3365C13.6684 12.3365 15.2639 11.6597 16.4542 10.553C15.5838 13.856 12.5762 16.2916 8.99984 16.2916C4.74264 16.2916 1.2915 12.8405 1.2915 8.58329C1.2915 5.00689 3.72712 1.99935 7.03012 1.12891C5.92343 2.31927 5.24658 3.91471 5.24658 5.66825Z"
                  stroke="#667085"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
              Theme Toggle
            </button>

            <button
              onClick={() => {
                onProfileOpen();
                setShowKebabMenu(false);
              }}
              className="w-full flex items-center gap-2 px-3 py-2 rounded hover:bg-gray-50 text-sm text-gray-700"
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
                  d="M5.121 17.804A9 9 0 1118.88 17.804M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              Profile
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
