"use client";

import { useRef, useEffect } from "react";
import { useAuthStore } from "@/store/authStore";
import { signOut } from "next-auth/react";

interface ProfileDropdownProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ProfileDropdown({ isOpen, onClose }: ProfileDropdownProps) {
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { user, clearAuth } = useAuthStore();

  const handleLogout = async () => {
    clearAuth();
    await signOut({ callbackUrl: "/" });
  };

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
        className="absolute right-4 sm:right-6 mt-2 w-64 bg-white rounded-lg shadow-lg border z-50"
      >
        <div className="p-4 border-b border-gray-100">
          <p className="text-sm font-bold text-gray-900">
            {user?.name || "User"}
          </p>
          <p className="text-xs text-gray-600">{user?.email}</p>
        </div>
        <div className="py-2">
          <button className="flex items-center w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
            Edit profile
          </button>
          <button className="flex items-center w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
            Account settings
          </button>
          <button className="flex items-center w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
            Support
          </button>
        </div>
        <div className="border-t border-gray-100 my-1" />
        <button
          onClick={handleLogout}
          className="flex items-center w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50"
        >
          Sign out
        </button>
      </div>
    </div>
  );
}
