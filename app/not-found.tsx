'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function NotFound() {
  const router = useRouter();

  const handleGoBack = () => {
    router.back();
  };

  return (
    <div className="min-h-screen bg-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="grid grid-cols-10 grid-rows-5 h-full w-full">
          {Array.from({ length: 50 }).map((_, index) => {
            const row = Math.floor(index / 10);
            const col = index % 10;
            
            const isVisible = !(
              (row === 0 && col >= 7) ||
              (row === 1 && col >= 8) ||
              (row === 2 && col >= 9)
            );
            
            return (
              <div
                key={index}
                className={`border border-gray-300 ${
                  isVisible ? 'bg-black' : 'bg-transparent border-transparent'
                }`}
              />
            );
          })}
        </div>
      </div>

      <div className="absolute top-8 right-8 w-6 h-6 bg-gray-300 opacity-30" />
      

      <div className="absolute bottom-8 left-8 w-6 h-6 bg-gray-300 opacity-30" />


      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4">
        <div className="text-center max-w-md">

          <h1 className="text-8xl lg:text-9xl font-bold text-gray-800 mb-4">
            404
          </h1>
          

          <h2 className="text-3xl lg:text-4xl font-semibold text-gray-800 mb-6">
            Page Not Found
          </h2>
          

          <p className="text-lg text-gray-600 mb-8 leading-relaxed">
            Don't worry, you can head back to the homepage or use the navigation menu to find what you need
          </p>
          

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={handleGoBack}
              className="flex items-center justify-center px-6 py-3 bg-white border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition-colors"
            >
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Go back
            </button>
            
            <Link
              href="/"
              className="flex items-center justify-center px-6 py-3 bg-primary text-white rounded-lg font-medium hover:opacity-90 transition-colors"
            >
              Back to home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
