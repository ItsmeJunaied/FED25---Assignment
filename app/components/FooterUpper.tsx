"use client";

import { useState } from "react";
import Image from "next/image";

export default function FooterUpper() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Newsletter subscription:", email);
    setEmail("");
  };

  return (
    <div className="bg-gray-50 lg:p-[var(--Spacing-28,112px)] p-[16px]">
      <div className="">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

          <div className="space-y-6">

            <div className="flex items-center">
              <Image
                src="/image/logo/logo_pimjo.png"
                alt="PIMJO Logo"
                width={120}
                height={40}
                className="h-7 w-auto"
              />
            </div>


            <p className="text-gray-600 text-sm leading-relaxed">
              TailGrids comes with all the essential UI components you need to
              create beautiful websites based on Tailwind CSS.
            </p>

            {/* Social Media */}
            <div className="space-y-3">
              <p className="text-gray-600 text-sm">Follow us on</p>
              <div className="flex space-x-3">
                <button className="w-8 h-8 flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                  >
                    <g clip-path="url(#clip0_8_27970)">
                      <path
                        d="M20 10.0608C20 4.53794 15.5229 0.060791 10 0.060791C4.47715 0.060791 0 4.53794 0 10.0608C0 15.052 3.65684 19.1891 8.4375 19.9393V12.9514H5.89844V10.0608H8.4375V7.85767C8.4375 5.35142 9.93047 3.96704 12.2146 3.96704C13.3084 3.96704 14.4531 4.16235 14.4531 4.16235V6.62329H13.1922C11.95 6.62329 11.5625 7.39419 11.5625 8.18579V10.0608H14.3359L13.8926 12.9514H11.5625V19.9393C16.3432 19.1891 20 15.052 20 10.0608Z"
                        fill="#374151"
                      />
                    </g>
                    <defs>
                      <clipPath id="clip0_8_27970">
                        <rect width="20" height="20" fill="white" />
                      </clipPath>
                    </defs>
                  </svg>
                </button>
                <button className="w-8 h-8  flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                  >
                    <g clip-path="url(#clip0_8_27971)">
                      <path
                        fill-rule="evenodd"
                        clip-rule="evenodd"
                        d="M13.2874 19.1666L8.66288 12.575L2.87356 19.1666H0.424316L7.57625 11.0258L0.424316 0.833252H6.71261L11.0712 7.04577L16.5322 0.833252H18.9815L12.1614 8.59699L19.5757 19.1666H13.2874ZM16.0149 17.3083H14.366L3.93127 2.69159H5.58043L9.75961 8.54422L10.4823 9.5598L16.0149 17.3083Z"
                        fill="#9CA3AF"
                      />
                    </g>
                    <defs>
                      <clipPath id="clip0_8_27971">
                        <rect width="20" height="20" fill="white" />
                      </clipPath>
                    </defs>
                  </svg>
                </button>
                <button className="w-8 h-8  flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                  >
                    <g clip-path="url(#clip0_8_27972)">
                      <path
                        d="M11.0275 0C12.1529 0.00186007 12.7233 0.00782031 13.2161 0.0224908L13.4102 0.0288311C13.6344 0.0368014 13.8556 0.0468017 14.1223 0.0593021C15.1864 0.108474 15.9124 0.27681 16.5499 0.524319C17.209 0.778498 17.7657 1.12184 18.3216 1.6777C18.8766 2.23355 19.22 2.7919 19.475 3.44943C19.7216 4.08612 19.89 4.81282 19.94 5.87701C19.9519 6.14369 19.9615 6.3649 19.9694 6.58915L19.9757 6.78325C19.9903 7.276 19.997 7.84642 19.9991 8.9719L19.9999 9.71753C20 9.80863 20 9.90263 20 9.99963L19.9999 10.2817L19.9993 11.0275C19.9974 12.1529 19.9915 12.7233 19.9768 13.2161L19.9704 13.4102C19.9625 13.6345 19.9525 13.8557 19.94 14.1223C19.8908 15.1865 19.7216 15.9123 19.475 16.5499C19.2208 17.2091 18.8766 17.7658 18.3216 18.3216C17.7657 18.8767 17.2065 19.22 16.5499 19.475C15.9124 19.7217 15.1864 19.89 14.1223 19.94C13.8556 19.9519 13.6344 19.9616 13.4102 19.9694L13.2161 19.9757C12.7233 19.9904 12.1529 19.997 11.0275 19.9992L10.2818 20C10.1907 20 10.0967 20 9.99965 20H9.71754L8.97182 19.9993C7.84637 19.9975 7.27597 19.9915 6.78321 19.9768L6.58912 19.9705C6.36486 19.9625 6.14365 19.9525 5.87698 19.94C4.81278 19.8909 4.08775 19.7217 3.4494 19.475C2.79103 19.2209 2.23351 18.8767 1.67766 18.3216C1.12181 17.7658 0.779298 17.2066 0.524289 16.5499C0.27678 15.9123 0.109274 15.1865 0.0592718 14.1223C0.0473914 13.8557 0.0377009 13.6345 0.0298506 13.4102L0.0235604 13.2161C0.0089299 12.7233 0.00225974 12.1529 9.96637e-05 11.0275L-3.05176e-05 8.9719C0.00182955 7.84642 0.00777978 7.276 0.0224503 6.78325L0.0288006 6.58915C0.0367709 6.3649 0.0467714 6.14369 0.0592718 5.87701C0.108434 4.81198 0.27678 4.08695 0.524289 3.44943C0.778458 2.79107 1.12181 2.23355 1.67766 1.6777C2.23351 1.12184 2.79187 0.779328 3.4494 0.524319C4.08692 0.27681 4.81194 0.109304 5.87698 0.0593021C6.14365 0.0474317 6.36486 0.0377414 6.58912 0.0298912L6.78321 0.0236007C7.27597 0.00896019 7.84637 0.00229002 8.97182 0.000129943L11.0275 0ZM9.99965 4.99948C7.23663 4.99948 4.99945 7.23909 4.99945 9.99963C4.99945 12.7626 7.23906 14.9998 9.99965 14.9998C12.7627 14.9998 14.9998 12.7602 14.9998 9.99963C14.9998 7.23666 12.7602 4.99948 9.99965 4.99948ZM9.99965 6.99955C11.6566 6.99955 12.9998 8.34227 12.9998 9.99963C12.9998 11.6566 11.657 12.9997 9.99965 12.9997C8.34269 12.9997 6.99953 11.6571 6.99953 9.99963C6.99953 8.34267 8.34219 6.99955 9.99965 6.99955ZM15.2498 3.49943C14.5605 3.49943 13.9998 4.05936 13.9998 4.74862C13.9998 5.4379 14.5597 5.99869 15.2498 5.99869C15.9391 5.99869 16.4999 5.43877 16.4999 4.74862C16.4999 4.05936 15.9382 3.49857 15.2498 3.49943Z"
                        fill="#9CA3AF"
                      />
                    </g>
                    <defs>
                      <clipPath id="clip0_8_27972">
                        <rect width="20" height="20" fill="white" />
                      </clipPath>
                    </defs>
                  </svg>
                </button>
                <button className="w-8 h-8  flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                  >
                    <g clip-path="url(#clip0_8_27973)">
                      <path
                        d="M18.5195 0H1.47656C0.660156 0 0 0.644531 0 1.44141V18.5547C0 19.3516 0.660156 20 1.47656 20H18.5195C19.3359 20 20 19.3516 20 18.5586V1.44141C20 0.644531 19.3359 0 18.5195 0ZM5.93359 17.043H2.96484V7.49609H5.93359V17.043ZM4.44922 6.19531C3.49609 6.19531 2.72656 5.42578 2.72656 4.47656C2.72656 3.52734 3.49609 2.75781 4.44922 2.75781C5.39844 2.75781 6.16797 3.52734 6.16797 4.47656C6.16797 5.42188 5.39844 6.19531 4.44922 6.19531ZM17.043 17.043H14.0781V12.4023C14.0781 11.2969 14.0586 9.87109 12.5352 9.87109C10.9922 9.87109 10.7578 11.0781 10.7578 12.3242V17.043H7.79688V7.49609H10.6406V8.80078H10.6797C11.0742 8.05078 12.043 7.25781 13.4844 7.25781C16.4883 7.25781 17.043 9.23438 17.043 11.8047V17.043Z"
                        fill="#9CA3AF"
                      />
                    </g>
                    <defs>
                      <clipPath id="clip0_8_27973">
                        <rect width="20" height="20" fill="white" />
                      </clipPath>
                    </defs>
                  </svg>
                </button>
              </div>
            </div>
          </div>


          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900">Clothing</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="#"
                  className="text-gray-600 text-sm hover:text-primary transition-colors"
                >
                  Tops
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-600 text-sm hover:text-primary transition-colors"
                >
                  Tops & Blouses
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-600 text-sm hover:text-primary transition-colors"
                >
                  Dresses
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-600 text-sm hover:text-primary transition-colors"
                >
                  Outerwear
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-600 text-sm hover:text-primary transition-colors"
                >
                  Accessories
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-600 text-sm hover:text-primary transition-colors"
                >
                  New Arrivals
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3 - Shoes Categories */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900">Shoes</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="#"
                  className="text-gray-600 text-sm hover:text-primary transition-colors"
                >
                  Hills shoed
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-600 text-sm hover:text-primary transition-colors"
                >
                  Running Shoes
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-600 text-sm hover:text-primary transition-colors"
                >
                  Sandals
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-600 text-sm hover:text-primary transition-colors"
                >
                  Ballet Pumps
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-600 text-sm hover:text-primary transition-colors"
                >
                  Slingback
                </a>
              </li>
              <li className="flex items-center">
                <a
                  href="#"
                  className="text-gray-600 text-sm hover:text-primary transition-colors"
                >
                  Sale
                </a>
                <span className="ml-2 bg-[#FEF2F2] text-[#B91C1C] text-xs px-2 py-1 rounded">
                  Hot Item
                </span>
              </li>
            </ul>
          </div>


          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900">Newsletter</h3>
            <p className="text-gray-600 text-sm">
              Signup for latest news and insights from TailGrids
            </p>
            <form onSubmit={handleSubscribe} className="space-y-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="w-full px-4 py-3 border placeholder:text-[#9CA3AF] border-[#D1D5DB] rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                required
              />
              <button
                type="submit"
                className="w-full bg-primary text-white py-3 px-4 rounded-lg font-medium hover:opacity-90 transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
