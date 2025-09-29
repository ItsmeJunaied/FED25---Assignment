'use client';

import { useCartStore } from '@/store/cartStore';
import { useCurrencyStore } from '@/store/currencyStore';
import Image from 'next/image';

export default function CartSidebar() {
  const { 
    items, 
    isOpen, 
    closeCart, 
    removeFromCart, 
    updateQuantity, 
    clearCart, 
    getTotalItems, 
    getTotalPrice 
  } = useCartStore();
  
  const { convertPrice, formatPrice } = useCurrencyStore();

  const totalPrice = getTotalPrice();
  const convertedTotal = convertPrice(totalPrice);
  const formattedTotal = formatPrice(convertedTotal);
  
  const deliveryFee = totalPrice > 100 ? 0 : 10; 
  const convertedDelivery = convertPrice(deliveryFee);
  const formattedDelivery = formatPrice(convertedDelivery);
  
  const subtotal = totalPrice + deliveryFee;
  const convertedSubtotal = convertPrice(subtotal);
  const formattedSubtotal = formatPrice(convertedSubtotal);

  if (!isOpen) return null;

  return (
    <>
      <div 
        className="fixed inset-0  z-40"
        onClick={closeCart}
      />
      
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-xl z-50 flex flex-col">

        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-black">
            Shopping Cart ({getTotalItems()})
          </h2>
          <button
            onClick={closeCart}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>


        <div className="flex-1 overflow-y-auto p-6">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <Image src="/shopping.png" alt="cart" width={200} height={200} />
              <h3 className="text-lg font-medium text-black mb-2">No products in cart</h3>
              <p className="text-gray-600 mb-6">Add some products to get started</p>
              <button
                onClick={closeCart}
                className="bg-primary text-white px-6 py-3 rounded-lg font-medium hover:opacity-90 transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div key={item.id} className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg">

                  <div className="w-16 h-16 bg-gray-100 rounded-lg flex-shrink-0 relative overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  

                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-black truncate">{item.name}</h3>
                    <p className="text-sm text-gray-600 truncate">{item.description}</p>
                    <p className="text-sm font-medium text-black">
                      {formatPrice(convertPrice(item.price))}
                    </p>
                  </div>
                  

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="w-8 h-8 bg-gray-100 text-black hover:bg-gray-200 rounded-full flex items-center justify-center transition-colors"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                      </svg>
                    </button>
                    <span className="w-8 text-center text-black font-medium">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="w-8 h-8 bg-gray-100 text-black hover:bg-gray-200 rounded-full flex items-center justify-center transition-colors"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                      </svg>
                    </button>
                  </div>
                  

                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="p-2 text-red-500 hover:bg-red-50 rounded-full transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>


        {items.length > 0 && (
          <div className="border-t border-gray-200 p-6 space-y-4">

            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-medium text-black">{formattedTotal}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Delivery</span>
                <span className="font-medium text-black">
                  {deliveryFee === 0 ? 'Free' : formattedDelivery}
                </span>
              </div>
              <div className="flex justify-between text-lg font-semibold border-t border-gray-200 pt-2">
                <span className="text-black">Total</span>
                <span className="text-black">{formattedSubtotal}</span>
              </div>
            </div>
            

            <div className="space-y-3">
              <button
                onClick={closeCart}
                className="w-full bg-gray-100 text-black py-3 px-4 rounded-lg font-medium hover:bg-gray-200 transition-colors"
              >
                Continue Shopping
              </button>
              <button
                onClick={() => {

                  console.log('Checkout clicked');
                }}
                className="w-full bg-primary text-white py-3 px-4 rounded-lg font-medium hover:opacity-90 transition-colors"
              >
                Checkout
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
