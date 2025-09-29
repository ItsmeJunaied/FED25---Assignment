"use client";

import { useState } from "react";
import Image from "next/image";
import { useCartStore } from "@/store/cartStore";
import { useFavoritesStore } from "@/store/favoritesStore";
import { useSearchStore } from "@/store/searchStore";
import FavoritesPopover from "@/components/FavoritesPopover";
import SearchPopup from "@/components/SearchPopup";

export default function ActionButtons() {
  const [showFavoritesPopover, setShowFavoritesPopover] = useState(false);
  const { getTotalItems, openCart } = useCartStore();
  const { getTotalFavorites } = useFavoritesStore();
  const { openSearch, isOpen: isSearchOpen, closeSearch } = useSearchStore();
  const totalItems = getTotalItems();
  const totalFavorites = getTotalFavorites();

  return (
    <div className="flex items-center gap-2 ">
      <div className="relative">
        <button 
          onClick={openSearch}
          className="text-gray-700 hover:text-gray-900 transition-colors p-1"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
          >
            <path
              d="M11.3253 2.92485C15.9645 2.92485 19.7256 6.68564 19.7257 11.3243C19.7256 13.374 18.9897 15.2511 17.7697 16.709L20.8556 19.795C21.1483 20.0878 21.1481 20.5626 20.8556 20.8555C20.5627 21.1484 20.0879 21.1484 19.795 20.8555L16.7091 17.7696C15.2511 18.9882 13.3743 19.7227 11.3253 19.7227C6.68631 19.7225 2.92518 15.9627 2.92493 11.3243C2.92507 6.68575 6.68624 2.92503 11.3253 2.92485ZM11.3253 4.42485C7.51438 4.42503 4.42507 7.51446 4.42493 11.3243C4.42518 15.134 7.51445 18.2225 11.3253 18.2227C15.1363 18.2227 18.2255 15.1341 18.2257 11.3243C18.2256 7.51435 15.1364 4.42485 11.3253 4.42485Z"
              fill="#374151"
            />
          </svg>
        </button>

        {/* Search Popup */}
        <SearchPopup 
          isOpen={isSearchOpen} 
          onClose={closeSearch} 
        />
      </div>

      <button 
        onClick={openCart}
        className="text-gray-700 hover:text-gray-900 relative"
      >
        <Image src="/cart-2.png" alt="cart" width={26} height={26} />

        {totalItems > 0 && (
          <span className="absolute -top-1 -right-1 bg-primary text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-medium">
            {totalItems}
          </span>
        )}
      </button>

      <div className="relative hidden lg:block">
        <button 
          onClick={() => setShowFavoritesPopover(!showFavoritesPopover)}
          className="text-gray-700 hover:text-gray-900 relative"
        >
          <svg className="w-6 h-6 lg:mt-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
          {totalFavorites > 0 && (
            <span className="absolute -top-1 -right-1 bg-primary text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-medium">
              {totalFavorites}
            </span>
          )}
        </button>

        {/* Favorites Popover */}
        <FavoritesPopover 
          isOpen={showFavoritesPopover} 
          onClose={() => setShowFavoritesPopover(false)} 
        />
      </div>
    </div>
  );
}
