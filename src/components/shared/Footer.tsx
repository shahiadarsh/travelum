"use client";

import Image from "next/image";
import Link from "next/link";
import { cormorant, openSans } from "@/app/fonts";
import { images } from "@/assets/images";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const linkStyles = "hover:text-[#D6986A] transition-colors duration-300";

  return (
    <footer
      className={`bg-[#010A2E] text-white pt-28 md:pb-0 md:pt-24 ${openSans.variable}`}
    >
      <div className=" mx-auto px-16 sm:px-14 lg:px-24 2xl:px-24">
        {/* Top Section with Logo, Links and Subscription */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 mb-24 md:mb-16 lg:mb-24 2xl:mb-40">
          {/* Left Section - Logo and Email */}
          <div className="col-span-1">
            <div className="flex-shrink-0">
              <Link className="block" href="/">
                <Image
                  alt="Travelum Logo"
                  className="h-16 md:h-20 w-auto"
                  height={64}
                  src={images.logoWhite}
                  width={64}
                />
              </Link>
            </div>

            {/* Email Subscription */}
            {/* <div className="mt-6 md:mt-16">
              <div className="relative w-full max-w-md 2xl:max-w-xl">
                <input
                  type="email"
                  placeholder="EMAIL ADDRESS"
                  className="w-full bg-transparent border-b border-white py-2 focus:outline-none text-white placeholder-white font-opensans pl-1 pr-12"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="absolute -right-2 bottom-0 transition-opacity"
                >
                  <CustomArrow direction="left" size="large" />
                </button>
              </div>
            </div> */}
          </div>

          {/* Right Section - Navigation Links */}
          <div className="col-span-1 grid grid-cols-1 sm:grid-cols-3 gap-16 sm:text-left sm:gap-5 2xl:gap-10 my-8 lg:mt-0">
            {/* About Column */}
            <div>
              <h2
                className={`text-2xl md:text-3xl font-semibold ${cormorant.className} mb-5`}
              >
                About
              </h2>
              <ul className=" font-opensans text-sm tracking-wide space-y-3">
                <li>
                  <Link className={linkStyles} href="/contact">
                    <span className="relative group">
                      CONTACT
                      <span className="absolute left-0 bottom-[-2px] w-0 h-[1px] bg-[#D6986A] transition-all duration-300 group-hover:w-full"></span>
                    </span>
                  </Link>
                </li>
                {/* <li>
                  <Link href="/team" className={linkStyles}>
                    <span className="relative group">
                      TEAM
                      <span className="absolute left-0 bottom-[-2px] w-0 h-[1px] bg-[#D6986A] transition-all duration-300 group-hover:w-full"></span>
                    </span>
                  </Link>
                </li> */}
                <li>
                  <Link className={linkStyles} href="/about">
                    <span className="relative group">
                      ABOUT US
                      <span className="absolute left-0 bottom-[-2px] w-0 h-[1px] bg-[#D6986A] transition-all duration-300 group-hover:w-full"></span>
                    </span>
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact Column */}
            <div>
              <h2
                className={`text-2xl md:text-3xl font-semibold ${cormorant.className} mb-5`}
              >
                Contact
              </h2>
              <ul className=" font-opensans text-sm tracking-wide space-y-3">
                <li>
                  <Link className={linkStyles} href="/magazine">
                    <span className="relative group">
                      MAGAZINE
                      <span className="absolute left-0 bottom-[-2px] w-0 h-[1px] bg-[#D6986A] transition-all duration-300 group-hover:w-full"></span>
                    </span>
                  </Link>
                </li>
                {/* <li>
                  <Link href="/advertising" className={linkStyles}>
                    <span className="relative group">
                      ADVERTISING
                      <span className="absolute left-0 bottom-[-2px] w-0 h-[1px] bg-[#D6986A] transition-all duration-300 group-hover:w-full"></span>
                    </span>
                  </Link>
                </li> */}
                <li>
                  <Link className={linkStyles} href="/contact">
                    <span className="relative group">
                      GET IN TOUCH
                      <span className="absolute left-0 bottom-[-2px] w-0 h-[1px] bg-[#D6986A] transition-all duration-300 group-hover:w-full"></span>
                    </span>
                  </Link>
                </li>
              </ul>
            </div>

            {/* Follow Us Column */}
            <div>
              <h2
                className={`text-2xl md:text-3xl font-semibold ${cormorant.className} mb-5`}
              >
                Follow us:
              </h2>
              <div className="flex justify-start items-center gap-6 mt-4">
                {/* WhatsApp Icon */}
                <a
                  className="text-white hover:text-green-500 transition-colors duration-300"
                  href="https://wa.me/"
                  rel="noopener noreferrer"
                  target="_blank"
                  aria-label="WhatsApp"
                >
                  <svg
                    className="w-6 h-6"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                </a>

                {/* X Icon */}
                <a
                  className="text-white hover:text-gray-300 transition-colors duration-300"
                  href="https://x.com"
                  rel="noopener noreferrer"
                  target="_blank"
                  aria-label="X"
                >
                  <svg
                    className="w-6 h-6"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>

                {/* LinkedIn Icon */}
                <a
                  className="text-white hover:text-blue-600 transition-colors duration-300"
                  href="https://linkedin.com"
                  rel="noopener noreferrer"
                  target="_blank"
                  aria-label="LinkedIn"
                >
                  <svg
                    className="w-6 h-6"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section with Copyright */}
        <div className="border-t border-gray-700 pt-6 text-base pb-8">
          <div className="flex flex-col md:flex-row justify-between ">
            <p className=" font-opensans text-[#7f7f7f]">
              © {currentYear} Travelum
            </p>
            <p className=" font-opensans text-[#7f7f7f] mt-1 md:mt-0">
              All Rights Reserved
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
