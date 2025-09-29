'use client';

import Image from 'next/image';

export default function CategorySection() {
  const categories = [
    {
      name: 'DSLR Camera',
      products: 50,
      image: '/image/CategoryImages/Category_img_camera.png',
    },
    {
      name: 'Wireless Earbuds',
      products: 45,
      image: '/image/CategoryImages/Category_img_earbuds.png',
    },
    {
      name: 'Wristwatch',
      products: 57,
      image: '/image/CategoryImages/Category_img_watch.png',
    },
    {
      name: 'SkyFlyer Drone',
      products: 86,
      image: '/image/CategoryImages/Category_img_drone.png',
    },
    {
      name: 'Smart Speaker',
      products: 38,
      image: '/image/CategoryImages/Category_img_speaker.png',
    },
  ];

  return (
    <section className="bg-[#F3F4F6] ">
      <div className=" lg:p-[var(--Spacing-28,112px)] p-[16px]">
        <div className="text-start mb-12 lg:mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Shop by Category
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl  leading-relaxed">
            Explore our curated selection of products across premium categories, from
            everyday essentials to exclusive limited collections.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {categories.map((category, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-sm p-2 flex flex-col items-center text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <div className="w-full h-[250px] relative mb-4 bg-gray-50 rounded-2xl flex items-center justify-center">
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  className=" object-cover rounded-2xl"
                />
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-1">
                {category.name}
              </h3>
              <p className="text-sm text-gray-500 pb-3">
                {category.products} Products
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
