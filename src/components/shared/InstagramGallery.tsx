"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { cormorant } from "@/app/fonts";

// Define TypeScript interfaces
interface GalleryImage {
  id: string;
  src: string;
  alt: string;
}

interface InstagramGalleryProps {
  images?: GalleryImage[];
  username?: string;
  followText?: string;
  showNavigation?: boolean;
}

// Gallery images
const galleryImages: GalleryImage[] = [
  {
    id: "1",
    src: "/home_blog_3.jpg",
    alt: "Gallery image 1",
  },
  {
    id: "2",
    src: "/insta-gallery-img-2.jpg",
    alt: "Gallery image 2",
  },
  {
    id: "3",
    src: "/insta-gallery-img-1.jpg",
    alt: "Gallery image 3",
  },
  {
    id: "4",
    src: "/insta-gallery-img-4.jpg",
    alt: "Gallery image 4",
  },
];

export default function InstagramGallery({
  images = galleryImages,
  username = "ELIPSA",
  followText = "FOLLOW",
  showNavigation = true,
}: InstagramGalleryProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [displayImages, setDisplayImages] = useState<GalleryImage[]>([]);

  // Initialize with duplicated images for infinite scroll
  useEffect(() => {
    // Add copies of the first images at the end and last images at the beginning
    const extendedImages = [
      ...images.slice(-2), // Last 2 images at the start
      ...images, // Original images
      ...images.slice(0, 2), // First 2 images at the end
    ];
    setDisplayImages(extendedImages);
  }, [images]);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (container) {
      // Initially scroll to the first real image (after the duplicates)
      container.scrollLeft = 2 * 304; // 300px width + 4px gap
    }
  }, [displayImages]);

  const handleScroll = () => {
    const container = scrollContainerRef.current;
    if (!container || isTransitioning) return;

    const scrollLeft = container.scrollLeft;
    const scrollWidth = container.scrollWidth;
    const containerWidth = container.clientWidth;
    const imageWidth = 304; // 300px + 4px gap

    // If scrolled to the end (last duplicate)
    if (scrollLeft + containerWidth >= scrollWidth - 50) {
      setIsTransitioning(true);
      // Jump to the corresponding position at the start (after first duplicates)
      container.style.scrollBehavior = "auto";
      container.scrollLeft = imageWidth * 2;
      setTimeout(() => {
        container.style.scrollBehavior = "smooth";
        setIsTransitioning(false);
      }, 0);
    }
    // If scrolled to the start (first duplicate)
    else if (scrollLeft <= 50) {
      setIsTransitioning(true);
      // Jump to the corresponding position at the end (before last duplicates)
      container.style.scrollBehavior = "auto";
      container.scrollLeft = scrollWidth - imageWidth * 4;
      setTimeout(() => {
        container.style.scrollBehavior = "smooth";
        setIsTransitioning(false);
      }, 0);
    }
  };

  const scrollTo = (direction: "left" | "right") => {
    const container = scrollContainerRef.current;
    if (!container || isTransitioning) return;

    const scrollAmount = direction === "left" ? -304 : 304;
    container.scrollBy({
      left: scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <div className="w-full  mx-auto pt-12 lg:pt-16 pb-32 box2">
      <style jsx>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>

      {/* Header */}
      <div className={`text-center my-8 ${cormorant.variable}`}>
        <h2 className="text-4xl md:text-4xl lg:text-5xl tracking-wide font-cormorant font-semibold text-heading">
          {followText} @{username} ON INSTAGRAM
        </h2>
      </div>

      {/* Gallery */}
      <div className="relative w-full">
        <div
          className="flex flex-row gap-4 overflow-x-auto no-scrollbar scroll-smooth"
          onScroll={handleScroll}
          ref={scrollContainerRef}
        >
          {displayImages.map((image, index) => (
            <div
              className="relative w-[300px] flex-none aspect-square overflow-hidden group cursor-pointer"
              key={`${image.id}-${index}`}
            >
              <Image
                alt={image.alt}
                className="w-full h-full object-cover"
                fill
                sizes="300px"
                src={image.src || "/placeholder.svg"}
              />
              <div className="absolute inset-1 bg-black/0 group-hover:bg-black/30 transition-all duration-500 flex items-center justify-center">
                <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-sm tracking-wider transform translate-y-4 group-hover:translate-y-0">
                  @{username}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation arrows */}
        {showNavigation && images.length > 1 && (
          <>
            <div
              className="absolute top-1/2 left-4 -translate-y-1/2 cursor-pointer z-10 transform transition-transform duration-200 active:translate-x-[-4px]"
              onClick={() => scrollTo("left")}
            >
              <svg
                className="transition-all duration-300 hover:scale-110"
                height="55pt"
                preserveAspectRatio="xMidYMid meet"
                style={{
                  transform: "scaleX(-1)",
                  transformOrigin: "center",
                }}
                version="1.0"
                viewBox="0 0 129.000000 141.000000"
                width="50pt"
                xmlns="http://www.w3.org/2000/svg"
              >
                <g
                  fill="#000000"
                  stroke="none"
                  transform="translate(0.000000,141.000000) scale(0.100000,-0.100000)"
                >
                  <path d="M724 1116 c-9 -23 63 -165 122 -242 30 -40 80 -91 112 -115 31 -24 60 -45 64 -48 4 -4 -178 -5 -403 -3 -388 2 -410 1 -407 -15 3 -17 29 -18 408 -18 l405 0 -60 -45 c-75 -57 -155 -155 -199 -245 -46 -92 -55 -128 -31 -123 10 2 26 27 40 61 54 131 168 265 282 329 29 16 53 35 53 41 0 7 -25 25 -55 41 -107 56 -232 203 -282 332 -25 63 -38 77 -49 50z" />
                </g>
              </svg>
            </div>
            <div
              className="absolute top-1/2 right-4 -translate-y-1/2 cursor-pointer z-10 transform transition-transform duration-200 active:translate-x-[4px]"
              onClick={() => scrollTo("right")}
            >
              <svg
                className="transition-all duration-300 hover:scale-110"
                height="55pt"
                preserveAspectRatio="xMidYMid meet"
                version="1.0"
                viewBox="0 0 129.000000 141.000000"
                width="50pt"
                xmlns="http://www.w3.org/2000/svg"
              >
                <g
                  fill="#000000"
                  stroke="none"
                  transform="translate(0.000000,141.000000) scale(0.100000,-0.100000)"
                >
                  <path d="M724 1116 c-9 -23 63 -165 122 -242 30 -40 80 -91 112 -115 31 -24 60 -45 64 -48 4 -4 -178 -5 -403 -3 -388 2 -410 1 -407 -15 3 -17 29 -18 408 -18 l405 0 -60 -45 c-75 -57 -155 -155 -199 -245 -46 -92 -55 -128 -31 -123 10 2 26 27 40 61 54 131 168 265 282 329 29 16 53 35 53 41 0 7 -25 25 -55 41 -107 56 -232 203 -282 332 -25 63 -38 77 -49 50z" />
                </g>
              </svg>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
