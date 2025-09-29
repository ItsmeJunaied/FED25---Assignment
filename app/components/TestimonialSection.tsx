'use client';

import Image from 'next/image';
import { useTranslation } from 'react-i18next';

export default function TestimonialSection() {
  const { t } = useTranslation();
  
  const testimonials = [
    {
      id: 1,
      name: 'Kathryn Murphy',
      title: 'Ceo',
      image: '/image/CustomerImages/customer_Kathryn_Murphy.png',
      testimonial: 'Working with this team has been a game-changer — their attention to detail, creativity, and commitment to deadlines exceeded every expectation I had.',
      rating: 4.5,
    },
    {
      id: 2,
      name: 'Theresa Webb',
      title: 'Web Designer',
      image: '/image/CustomerImages/customer_Theresa_Webb.png',
      testimonial: 'What impressed me most wasn\'t just the design, but how deeply they cared about delivering something that made a difference for our users.',
      rating: 5,
    },
    {
      id: 3,
      name: 'Jerome Bell',
      title: 'Marketing Coordinator',
      image: '/image/CustomerImages/customer_jerome.png',
      testimonial: 'From the initial consultation to the final delivery, the process was seamless and incredibly professional — I\'ve never felt more confident in a partnership.',
      rating: 5,
    },
  ];

  return (
    <section className="bg-gray-50 ">
      <div className=" lg:p-[var(--Spacing-28,112px)] p-[16px]">
        <div className="mb-12 lg:mb-16">

          <div className="inline-block mb-4">
            <span className="bg-blue-100 text-primary text-sm font-medium px-3 py-1 rounded-full">
              Testimonial
            </span>
          </div>
          

          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 leading-tight">
            {t('hearFromCustomers')}
          </h2>
        </div>


        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow duration-300"
            >

              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, index) => {
                  const starNumber = index + 1;
                  const isHalfStar = testimonial.rating >= starNumber - 0.5 && testimonial.rating < starNumber;
                  const isFullStar = testimonial.rating >= starNumber;
                  
                  return (
                    <div key={index} className="relative">
                      <svg
                        className="w-5 h-5 text-white fill-current"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                      {isFullStar && (
                        <svg
                          className="w-5 h-5 text-yellow-400 fill-current absolute top-0 left-0"
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      )}
                      {isHalfStar && (
                        <div className="absolute top-0 left-0 w-2.5 h-5 overflow-hidden">
                          <svg
                            className="w-5 h-5 text-yellow-400 fill-current"
                            viewBox="0 0 20 20"
                          >
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>


              <blockquote className="text-gray-700 text-base leading-relaxed mb-6">
                "{testimonial.testimonial}"
              </blockquote>


              <div className="flex items-center">
                <div className="w-12 h-12 relative mr-4">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                    width={48}
                    height={48}
                    className="rounded-full object-cover"
                  />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 text-base">
                    {testimonial.name}
                  </h4>
                  <p className="text-gray-600 text-sm">
                    {testimonial.title}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
