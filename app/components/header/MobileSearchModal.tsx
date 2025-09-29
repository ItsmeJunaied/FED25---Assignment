"use client";

import { useRef, useEffect } from "react";

interface MobileSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileSearchModal({ isOpen, onClose }: MobileSearchModalProps) {
  const searchRef = useRef<HTMLInputElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen && searchRef.current) {
      searchRef.current.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
        onClose();
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-start justify-center p-4">
      <div 
        ref={modalRef}
        className="bg-white rounded-xl w-full max-w-md mt-20 shadow-2xl"
      >
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center gap-3">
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
            <input
              ref={searchRef}
              type="text"
              placeholder="Search or type command..."
              className="flex-1 text-gray-700 placeholder:text-gray-400 focus:outline-none text-lg"
            />
            <button
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-gray-600"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
        
        <div className="p-4">
          <div className="text-sm text-gray-500 mb-3">Quick actions</div>
          <div className="space-y-2">
            <button className="w-full text-left px-3 py-2 rounded-lg hover:bg-gray-50 text-gray-700">
              <div className="font-medium">Search products</div>
              <div className="text-xs text-gray-500">Find products by name or category</div>
            </button>
            <button className="w-full text-left px-3 py-2 rounded-lg hover:bg-gray-50 text-gray-700">
              <div className="font-medium">View orders</div>
              <div className="text-xs text-gray-500">Check recent orders and status</div>
            </button>
            <button className="w-full text-left px-3 py-2 rounded-lg hover:bg-gray-50 text-gray-700">
              <div className="font-medium">Manage users</div>
              <div className="text-xs text-gray-500">View and edit user accounts</div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
