"use client";

import { useRef, useState, useEffect } from "react";
import MobileTopBar from "./header/MobileTopBar";
import DesktopHeader from "./header/DesktopHeader";
import NotificationsDropdown from "./header/NotificationsDropdown";
import ProfileDropdown from "./header/ProfileDropdown";
import MobileSearchModal from "./header/MobileSearchModal";

interface HeaderProps {
  onToggleSidebar?: () => void;
}

export default function DashboardHeader({ onToggleSidebar }: HeaderProps) {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showMobileSearch, setShowMobileSearch] = useState(false);
  const [isLight, setIsLight] = useState(true);
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isLight) {
      document.documentElement.removeAttribute("data-theme");
    } else {
      document.documentElement.setAttribute("data-theme", "dark");
    }
  }, [isLight]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const isCmdK =
        (e.metaKey || e.ctrlKey) && (e.key === "k" || e.key === "K");
      if (isCmdK) {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleSearchFocus = () => {
    if (window.innerWidth < 640) {
      setShowMobileSearch(true);
    } else {
      searchRef.current?.focus();
    }
  };

  const handleNotificationsOpen = () => {
    setShowNotifications(true);
  };

  const handleProfileOpen = () => {
    setShowProfileMenu(true);
  };

  const handleThemeToggle = () => {
    setIsLight((v) => !v);
  };

  return (
    <header className="bg-white border-b border-gray-200 px-4 sm:px-6 py-3 sm:py-4">
      <MobileTopBar
        onToggleSidebar={onToggleSidebar || (() => {})}
        onSearchFocus={handleSearchFocus}
        onNotificationsOpen={handleNotificationsOpen}
        onProfileOpen={handleProfileOpen}
        onThemeToggle={handleThemeToggle}
      />

      <DesktopHeader
        onToggleSidebar={onToggleSidebar || (() => {})}
        onSearchFocus={handleSearchFocus}
        onNotificationsOpen={handleNotificationsOpen}
        onProfileOpen={handleProfileOpen}
        onThemeToggle={handleThemeToggle}
        isLight={isLight}
      />

      <NotificationsDropdown
        isOpen={showNotifications}
        onClose={() => setShowNotifications(false)}
      />

      <ProfileDropdown
        isOpen={showProfileMenu}
        onClose={() => setShowProfileMenu(false)}
      />

      <MobileSearchModal
        isOpen={showMobileSearch}
        onClose={() => setShowMobileSearch(false)}
      />
    </header>
  );
}
