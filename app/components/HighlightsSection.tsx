'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useCurrencyStore } from '@/store/currencyStore';
import { useCartStore } from '@/store/cartStore';
import { useFavoritesStore } from '@/store/favoritesStore';
import Notification from '@/components/Notification';

export default function HighlightsSection() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const [showNotification, setShowNotification] = useState(false);
  const [notificationMessage, setNotificationMessage] = useState('');
  const { convertPrice, formatPrice } = useCurrencyStore();
  const { addToCart } = useCartStore();
  const { addToFavorites, removeFromFavorites, isFavorite } = useFavoritesStore();

  const highlights = [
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
  ];

  const handleAddToCart = (item: typeof highlights[0]) => {
    addToCart({
      id: item.id,
      name: item.name,
      description: item.description,
      price: item.price,
      image: item.image
    });
    
    setNotificationMessage(`${item.name} added to cart!`);
    setShowNotification(true);
  };

  const handleToggleFavorite = (item: typeof highlights[0]) => {
    if (isFavorite(item.id)) {
      removeFromFavorites(item.id);
      setNotificationMessage(`${item.name} removed from favorites!`);
    } else {
      addToFavorites({
        id: item.id,
        name: item.name,
        description: item.description,
        price: item.price,
        image: item.image
      });
      setNotificationMessage(`${item.name} added to favorites!`);
    }
    setShowNotification(true);
  };

  return (
    <section className="bg-white ">
      <div className=" lg:p-[var(--Spacing-28,112px)] p-[16px]">
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Handpicked Highlights
          </h2>
          <p className="text-lg text-gray-600 max-w-xl mx-auto leading-relaxed">
            There are many variations of available but the majority have suffered alteration in some form.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((item) => (
            <div
              key={item.id}
              className=" rounded-lg p-6 relative group cursor-pointer"
              onMouseEnter={() => setHoveredCard(item.id)}
              onMouseLeave={() => setHoveredCard(null)}
            >

              {item.badge && (
                <div className="absolute top-10 left-10 z-10">
                  <span className="bg-[#FEF2F2] text-[#B91C1C] text-xs px-3 py-1 rounded-full font-medium">
                    {item.badge}
                  </span>
                </div>
              )}


              {hoveredCard === item.id && (
                <div className="absolute top-8 right-8 z-10">
                  <button 
                    onClick={() => handleToggleFavorite(item)}
                    className={`w-8 h-8 bg-white border border-gray-300 rounded-full flex items-center justify-center hover:bg-gray-50 transition-colors ${
                      isFavorite(item.id) ? 'border-red-300' : ''
                    }`}
                  >
                    <svg 
                      className={`w-4 h-4 ${isFavorite(item.id) ? 'text-red-500 fill-current' : 'text-gray-600'}`} 
                      fill={isFavorite(item.id) ? 'currentColor' : 'none'} 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  </button>
                </div>
              )}


              <div className="w-full h-[326px] bg-white rounded-lg mb-4 flex items-center justify-center relative overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className=""
                />
              </div>


              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-800">
                    {item.name}
                  </h3>
                  <span className="text-lg font-semibold text-gray-800">
                    {formatPrice(convertPrice(item.price))}
                  </span>
                </div>
                <p className="text-sm text-gray-600">
                  {item.description}
                </p>
              </div>


              <button
                onClick={() => handleAddToCart(item)}
                className={`w-full mt-4 py-3 px-4 rounded-lg font-medium transition-all duration-200 flex items-center justify-center gap-2 ${
                  hoveredCard === item.id
                    ? 'bg-primary text-white border border-primary'
                    : 'bg-white text-gray-800 border border-gray-300 hover:border-primary'
                }`}
              >
                <Image src="/cart-2.png" alt="cart" width={20} height={20} /> 
                Add to cart
              </button>
            </div>
          ))}
        </div>
      </div>
      

      {showNotification && (
        <Notification
          message={notificationMessage}
          type="success"
          onClose={() => setShowNotification(false)}
        />
      )}
    </section>
  );
}
