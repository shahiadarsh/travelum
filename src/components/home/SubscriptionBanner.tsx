"use client";

import Image from "next/image";
import Link from "next/link";
import type React from "react";
import { cormorant, openSans } from "@/app/fonts";
import { images } from "@/assets/images";
import CustomArrow from "../ui/CustomArrow";

interface SubscriptionBannerProps {
  title?: string;
  description?: string;
  ctaText?: string;
  ctaLink?: string;
  imageSrc?: string;
  imageAlt?: string;
  backgroundColor?: string;
}

const SubscriptionBanner: React.FC<SubscriptionBannerProps> = ({
  title = "Have Questions? Let's Connect.",
  description = "Ready to start your next adventure? Get in touch with us for personalized travel recommendations, collaboration opportunities, or any questions about our content.",

  ctaLink = "/contact",
  imageSrc = images.carousel3,
  imageAlt = "Person browsing magazine",
  backgroundColor = "#F7F4ED",
}) => {
  return (
    <section
      className={`w-full pt-32 pb-24 md:pt-36 md:pb-28 ${cormorant.className} ${openSans.variable}`}
      style={{ backgroundColor }}
    >
      <div className="box2 mx-auto ">
        <div className="flex flex-col lg:flex-row items-center md:items-stretch justify-between gap-8 lg:gap-12 xl:gap-10">
          {/* Image Column - Takes more space on desktop */}
          <div className="w-full lg:w-/5 xl:w-1/2">
            <div className="relative aspect-[4/3] w-full h-full">
              <Image
                src={imageSrc || "/placeholder.svg"}
                alt={imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 60vw"
                className="object-cover"
                priority
              />
            </div>
          </div>

          {/* Content Column - Right aligned with more spacing */}
          <div className="w-full xl:w-1/2 flex items-center">
            <div className="text-left max-w-xl md:w-full mx-auto md:mx-0 lg:pr-24 2xl:pr-0 lg:pl-8">
              <h2
                className={`text-3xl font-semibold md:text-4xl lg:text-6xl mb-6 text-heading ${cormorant.className}`}
              >
                {title}
              </h2>
              <p className={`text-[#7f7f7f] mb-10 text-md font-sans`}>
                {description}
              </p>

              <Link href={ctaLink} className="inline-flex items-center group">
                <span className=" font-medium font-sans uppercase text-black group-hover:text-[#D6986A] transition-colors duration-300 flex items-center">
                  Contact Us
                  {/* <svg
                    width="50"
                    height="50"
                    viewBox="0 0 129 141"
                    xmlns="http://www.w3.org/2000/svg"
                    className="pt-0.5 transform transition-all duration-300 ease-out group-hover:scale-x-150 group-hover:translate-x-1"
                  >
                    <path
                      d="M724 1116 c-9 -23 63 -165 122 -242 30 -40 80 -91 112 -115 31 -24 60 -45 64 -48 4 -4 -178 -5 -403 -3 -388 2 -410 1 -407 -15 3 -17 29 -18 408 -18 l405 0 -60 -45 c-75 -57 -155 -155 -199 -245 -46 -92 -55 -128 -31 -123 10 2 26 27 40 61 54 131 168 265 282 329 29 16 53 35 53 41 0 7 -25 25 -55 41 -107 56 -232 203 -282 332 -25 63 -38 77 -49 50z"
                      className="fill-gray-900 group-hover:fill-[#D6986A] transition-colors duration-300"
                      transform="translate(0,141) scale(0.1,-0.1)"
                    />
                  </svg> */}
                  <CustomArrow
                    direction="left"
                    className="ml-2"
                    size="xlarge"
                  />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SubscriptionBanner;
