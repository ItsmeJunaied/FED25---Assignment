"use client";

import { useState } from "react";
import Logo from "./navbar/Logo";
import MobileMenuButton from "./navbar/MobileMenuButton";
import DesktopNavigation from "./navbar/DesktopNavigation";
import ActionButtons from "./navbar/ActionButtons";
import UserMenu from "./navbar/UserMenu";
import MobileSidebar from "./navbar/MobileSidebar";

export default function Navbar() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  const openSidebar = () => setIsSidebarOpen(true);
  const closeSidebar = () => setIsSidebarOpen(false);
  const toggleUserMenu = () => setIsUserMenuOpen(!isUserMenuOpen);
  const closeUserMenu = () => setIsUserMenuOpen(false);

  return (
    <nav className="border-b border-gray-200">
      <div className=" lg:px-[var(--Spacing-28,112px)] px-[16px]">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center">
            <MobileMenuButton onClick={openSidebar} />
            <Logo />
          </div>

          <DesktopNavigation />

          <div className="flex items-center gap-3">
            <ActionButtons />
            <UserMenu
              isOpen={isUserMenuOpen}
              onToggle={toggleUserMenu}
              onClose={closeUserMenu}
            />
          </div>
        </div>

        <MobileSidebar isOpen={isSidebarOpen} onClose={closeSidebar} />
      </div>
    </nav>
  );
}
