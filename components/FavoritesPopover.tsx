'use client';

import { useRef, useEffect, useState } from 'react';
import { useFavoritesStore } from '@/store/favoritesStore';
import { useCurrencyStore } from '@/store/currencyStore';
import Image from 'next/image';

interface FavoritesPopoverProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function FavoritesPopover({ isOpen, onClose }: FavoritesPopoverProps) {
  const { items, removeFromFavorites } = useFavoritesStore();
  const { convertPrice, formatPrice } = useCurrencyStore();
  const popoverRef = useRef<HTMLDivElement>(null);

  console.log('FavoritesPopover - items:', items);
  console.log('FavoritesPopover - isOpen:', isOpen);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (popoverRef.current && !popoverRef.current.contains(event.target as Node)) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="absolute right-0 top-full mt-2 w-80 bg-white rounded-lg shadow-xl border z-[60]" ref={popoverRef}>
      <div className="p-4 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-black">
          Favorites ({items.length})
        </h3>
      </div>


      <div className="max-h-96 overflow-y-auto">
        {items.length === 0 ? (
          <div className="p-6 text-center">
            <svg className="w-12 h-12 text-gray-400 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
            <p className="text-gray-600">No favorites yet</p>
            <p className="text-sm text-gray-500">Add some products to your favorites</p>
          </div>
        ) : (
          <div className="p-2">
            {items.map((item) => (
              <div key={item.id} className="flex items-center gap-3 p-3 hover:bg-gray-50 rounded-lg transition-colors">

                <div className="w-12 h-12 bg-gray-100 rounded-lg flex-shrink-0 relative overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover"
                  />
                </div>
                

                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-black truncate text-sm">{item.name}</h4>
                  <p className="text-xs text-gray-600 truncate">{item.description}</p>
                  <p className="text-sm font-medium text-black">
                    {formatPrice(convertPrice(item.price))}
                  </p>
                </div>
                

                <button
                  onClick={() => removeFromFavorites(item.id)}
                  className="p-1 text-red-500 hover:bg-red-50 rounded-full transition-colors"
                  title="Remove from favorites"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
            ))}
          </div>
        )}
      </div>


      {items.length > 0 && (
        <div className="p-4 border-t border-gray-200">
          <button
            onClick={onClose}
            className="w-full bg-primary text-white py-2 px-4 rounded-lg font-medium hover:opacity-90 transition-colors"
          >
            View All Favorites
          </button>
        </div>
      )}
    </div>
  );
}
