'use client';

import { useRef, useEffect, useState } from 'react';
import { useSearchStore, SearchProduct } from '@/store/searchStore';
import { useCurrencyStore } from '@/store/currencyStore';
import Image from 'next/image';

interface SearchPopupProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SearchPopup({ isOpen, onClose }: SearchPopupProps) {
  const { query, results, isLoading, setQuery, setResults, setLoading, clearSearch } = useSearchStore();
  const { convertPrice, formatPrice } = useCurrencyStore();
  const [searchQuery, setSearchQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const popupRef = useRef<HTMLDivElement>(null);

  const allProducts: SearchProduct[] = [
    {
      id: 1,
      name: 'White Jacket',
      description: 'Lightweight & water-resistant',
      price: 249.00,
      image: '/image/HeighlightsImages/highlights_jacket.png',
      badge: null,
    },
    {
      id: 2,
      name: 'Tote Bag',
      description: 'Spacious & stylish',
      price: 249.00,
      image: '/image/HeighlightsImages/highlights_bag.png',
      badge: 'Hot Item',
    },
    {
      id: 3,
      name: 'Beige Cap',
      description: 'Soft breathable fabric',
      price: 249.00,
      image: '/image/HeighlightsImages/highlights_cap.png',
      badge: null,
    },
    {
      id: 4,
      name: 'Qua Watch',
      description: 'Modern rubber sole',
      price: 249.00,
      image: '/image/HeighlightsImages/highlights_watch.png',
      badge: null,
    },
    {
      id: 5,
      name: 'Samsung Galaxy S24 Ultra',
      description: 'Pro-grade camera, seamless 5G, and revolutionary AI',
      price: 899.00,
      image: '/image/BannerImages/Banner_Img_Samsung.png',
      badge: 'New',
    },
    {
      id: 6,
      name: 'Xiaomi Security Camera',
      description: 'Smart security home camera with night vision',
      price: 199.00,
      image: '/image/BannerImages/Banner_Img_cctv.png',
      badge: 'Sale',
    },
    {
      id: 7,
      name: 'Redmi Smart Watch 5',
      description: 'Modern smartwatch with health tracking',
      price: 149.00,
      image: '/image/BannerImages/Banner_Img_watch.png',
      badge: 'Popular',
    }
  ];

  
  const performSearch = (searchTerm: string) => {
    if (!searchTerm.trim()) {
      setResults([]);
      return;
    }

    setLoading(true);
    
    
    setTimeout(() => {
      const filtered = allProducts.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setResults(filtered);
      setLoading(false);
    }, 300);
  };

  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchQuery(value);
    setQuery(value);
    performSearch(value);
  };

  
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      inputRef.current?.focus();
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose]);

  
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (popupRef.current && !popupRef.current.contains(event.target as Node)) {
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

  
  useEffect(() => {
    if (!isOpen) {
      setSearchQuery('');
      clearSearch();
    }
  }, [isOpen, clearSearch]);

  if (!isOpen) return null;

  return (
    <div className="absolute right-0 top-full mt-2 w-72 sm:w-80 md:w-96 lg:w-[500px] bg-white rounded-lg shadow-xl border z-[60] animate-slide-down" ref={popupRef}>
      
      <div className="p-3 sm:p-4 border-b border-gray-200">
        <div className="relative">
          <input
            ref={inputRef}
            type="text"
            placeholder="Search for products..."
            value={searchQuery}
            onChange={handleInputChange}
            className="w-full px-3 sm:px-4 py-2 sm:py-3 pr-10 sm:pr-12 text-sm sm:text-lg border placeholder:text-gray-500 text-black border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          />
          <button
            onClick={onClose}
            className="absolute right-2 sm:right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
          >
            <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>

      
      <div className="max-h-80 sm:max-h-96 overflow-y-auto">
        {isLoading ? (
          <div className="p-6 sm:p-8 text-center">
            <div className="animate-spin rounded-full h-6 w-6 sm:h-8 sm:w-8 border-b-2 border-primary mx-auto"></div>
            <p className="mt-2 text-sm sm:text-base text-gray-600">Searching...</p>
          </div>
        ) : searchQuery.trim() === '' ? (
          <div className="p-6 sm:p-8 text-center">
            <svg className="w-10 h-10 sm:w-12 sm:h-12 text-gray-400 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <p className="text-sm sm:text-base text-gray-600">Start typing to search for products</p>
          </div>
        ) : results.length === 0 ? (
          <div className="p-6 sm:p-8 text-center">
            <svg className="w-10 h-10 sm:w-12 sm:h-12 text-gray-400 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6-4h6m2 5.291A7.962 7.962 0 0112 15c-2.34 0-4.29-1.009-5.824-2.709" />
            </svg>
            <p className="text-sm sm:text-base text-gray-600">No products found for "{searchQuery}"</p>
            <p className="text-xs sm:text-sm text-gray-500">Try different keywords</p>
          </div>
        ) : (
          <div className="p-1 sm:p-2">
            <div className="px-3 sm:px-4 py-2 text-xs sm:text-sm text-gray-600 border-b border-gray-100">
              {results.length} result{results.length !== 1 ? 's' : ''} found
            </div>
            {results.map((product) => (
              <div key={product.id} className="flex items-center gap-2 sm:gap-4 p-2 sm:p-4 hover:bg-gray-50 rounded-lg transition-colors">
                
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gray-100 rounded-lg flex-shrink-0 relative overflow-hidden">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover"
                  />
                  {product.badge && (
                    <div className="absolute -top-1 -right-1">
                      <span className="bg-primary text-white text-xs px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full font-medium">
                        {product.badge}
                      </span>
                    </div>
                  )}
                </div>
                
                
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-black truncate text-sm sm:text-base">{product.name}</h4>
                  <p className="text-xs sm:text-sm text-gray-600 truncate">{product.description}</p>
                  <p className="text-xs sm:text-sm font-medium text-black">
                    {formatPrice(convertPrice(product.price))}
                  </p>
                </div>
                
                
                <button className="px-2 sm:px-4 py-1.5 sm:py-2 bg-primary text-white rounded-lg text-xs sm:text-sm font-medium hover:opacity-90 transition-colors">
                  View
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}