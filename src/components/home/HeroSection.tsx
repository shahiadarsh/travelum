"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import type React from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import { cormorant, openSans } from "@/app/fonts";

// Circular animation keyframes
const circleAnimation = `
  @keyframes drawCircle {
    0% {
      stroke-dashoffset: 350;
      opacity: 0;
    }
    100% {
      stroke-dashoffset: 0;
      opacity: 1;
    }
  }

  .subtitle-circle {
    stroke-dasharray: 350;
    stroke-dashoffset: 350;
    opacity: 0;
  }

  .subtitle-circle.animate {
    animation: drawCircle 1.5s ease forwards;
  }
`;

interface SlideData {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  slideNumber: string;
  slug?: string;
}

interface HeroSectionProps {
  pinnedBlogs?: any[];
}

const HeroSection: React.FC<HeroSectionProps> = ({ pinnedBlogs = [] }) => {
  // Create slides from pinned blogs or use default slides
  const slides: SlideData[] =
    pinnedBlogs.length > 0
      ? pinnedBlogs.map((blog, index) => ({
          id: blog._id,
          title: blog.title,
          subtitle: (() => {
            const date = new Date(blog.createdAt);
            const day = date.getDate();
            const month = date.toLocaleDateString("en-US", { month: "short" });
            let suffix: any;
            if (day % 10 === 1 && day % 100 !== 11) suffix = "st";
            else if (day % 10 === 2 && day % 100 !== 12) suffix = "nd";
            else if (day % 10 === 3 && day % 100 !== 13) suffix = "rd";
            else suffix = "th";
            return `${month.toUpperCase()} ${day}${suffix}`;
          })(),
          image: blog.thumbnail || "/placeholder1.svg",
          slideNumber: `${String(index + 1).padStart(2, "0")}/${String(pinnedBlogs.length).padStart(2, "0")}`,
          slug: blog.slug,
        }))
      : [
          {
            id: "1",
            title: "Discover New Destinations",
            subtitle: "JAN 15th",
            image: "/placeholder1.svg",
            slideNumber: "01/03",
          },
          {
            id: "2",
            title: "Explore Travel Inspirations",
            subtitle: "FEB 20th",
            image: "/placeholder2.svg",
            slideNumber: "02/03",
          },
          {
            id: "3",
            title: "Plan Your Dream Journey",
            subtitle: "MAR 25th",
            image: "/placeholder3.svg",
            slideNumber: "03/03",
          },
        ];
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState<"next" | "prev">("next");
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [cursorPosition, setCursorPosition] = useState<"left" | "right">(
    "left"
  );
  const [cursorRotation, setCursorRotation] = useState(0); // New state for cursor rotation
  const carouselRef = useRef<HTMLDivElement>(null);
  const autoPlayRef = useRef<NodeJS.Timeout | undefined>(undefined);
  const cursorAnimationRef = useRef<number | null>(null); // For animation frame

  // Add required styles to head
  useEffect(() => {
    const style = document.createElement("style");
    style.innerHTML = `
    /* Base cursor style with no rotation - we'll rotate it with JS */
    .custom-cursor {
      cursor: url("data:image/svg+xml;utf8,<svg version='1.0' xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 129 141'><g transform='translate(0.000000,141.000000) scale(0.100000,-0.100000)' fill='black' stroke='none'><path d='M724 1116 c-9 -23 63 -165 122 -242 30 -40 80 -91 112 -115 31 -24 60 -45 64 -48 4 -4 -178 -5 -403 -3 -388 2 -410 1 -407 -15 3 -17 29 -18 408 -18 l405 0 -60 -45 c-75 -57 -155 -155 -199 -245 -46 -92 -55 -128 -31 -123 10 2 26 27 40 61 54 131 168 265 282 329 29 16 53 35 53 41 0 7 -25 25 -55 41 -107 56 -232 203 -282 332 -25 63 -38 77 -49 50z'/></g></svg>") 50 50, auto;
    }
    
    ${circleAnimation}

    /* Next slide title preview styles - Modified to come from the right side with line wrapping */
    .next-slide-title {
      position: absolute;
      right: -20%;
      top: 50%;
      transform: translateY(-50%);
      writing-mode: horizontal-tb;
      text-orientation: mixed;
      transform-origin: right;
      opacity: 0.15;
      font-size: 5rem;
      line-height: 1;
      z-index: 5;
      color: #000;
      letter-spacing: 0.02em;
      pointer-events: none;
      text-align: right;
      width: 35%;
      display: block;
      white-space: normal;
      word-wrap: break-word;
      overflow-wrap: break-word;
      hyphens: auto;
      padding-right: 0;
      margin-right: 0;
    }
    
    /* Mobile version of next slide title preview styles - with line wrapping */
    .next-slide-title-mobile {
      position: absolute;
      right: -40%;
      bottom: 10%;
      opacity: 0.3;
      font-size: 2rem;
      line-height: 1.2;
      white-space: normal;
      z-index: 5;
      color: #000;
      letter-spacing: 0.02em;
      pointer-events: none;
      text-align: right;
      width: 80%;
      word-wrap: break-word;
      overflow-wrap: break-word;
      hyphens: auto;
    }
  `;
    document.head.appendChild(style);

    return () => {
      document.head.removeChild(style);
    };
  }, []);

  const goToSlide = useCallback(
    (index: number, slideDirection: "next" | "prev" = "next") => {
      setDirection(slideDirection);
      setCurrentSlide(index);
    },
    []
  );

  const goToNextSlide = useCallback(() => {
    const nextSlide = (currentSlide + 1) % slides.length;
    goToSlide(nextSlide, "next");
  }, [currentSlide, goToSlide]);

  const goToPrevSlide = useCallback(() => {
    const prevSlide = (currentSlide - 1 + slides.length) % slides.length;
    goToSlide(prevSlide, "prev");
  }, [currentSlide, goToSlide]);

  // Auto-generation effect
  useEffect(() => {
    if (isAutoPlaying) {
      autoPlayRef.current = setInterval(() => {
        goToNextSlide();
      }, 5000); // Increased from 3000 to allow more time to view the slower animations
    }

    return () => {
      if (autoPlayRef.current) {
        clearInterval(autoPlayRef.current);
      }
    };
  }, [isAutoPlaying, goToNextSlide]);

  // Handle user interaction - pause auto-generation
  const handleUserInteraction = useCallback(() => {
    setIsAutoPlaying(false);
    if (autoPlayRef.current) {
      clearInterval(autoPlayRef.current);
    }
    // Resume after 8 seconds of inactivity (increased to match slower animations)
    setTimeout(() => setIsAutoPlaying(true), 8000);
  }, []);

  // Smooth cursor rotation animation
  useEffect(() => {
    // Target rotation based on cursor position
    const targetRotation = cursorPosition === "left" ? 180 : 0;

    // Cancel any existing animation
    if (cursorAnimationRef.current) {
      cancelAnimationFrame(cursorAnimationRef.current);
    }

    // Animate rotation smoothly
    const animateRotation = () => {
      setCursorRotation((prev) => {
        // Calculate the next rotation step
        const diff = targetRotation - prev;

        // If we're very close to the target, just set it directly
        if (Math.abs(diff) < 1) {
          return targetRotation;
        }

        // Otherwise, move a percentage of the way there
        const step = diff * 0.1; // Adjust this value to control speed (0.1 = 10% per frame)
        return prev + step;
      });

      // Continue animation if not at target
      if (Math.abs(cursorRotation - targetRotation) > 0.5) {
        cursorAnimationRef.current = requestAnimationFrame(animateRotation);
      }
    };

    // Start animation
    cursorAnimationRef.current = requestAnimationFrame(animateRotation);

    // Cleanup
    return () => {
      if (cursorAnimationRef.current) {
        cancelAnimationFrame(cursorAnimationRef.current);
      }
    };
  }, [cursorPosition, cursorRotation]);

  // Handle mouse movement
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!carouselRef.current) return;

    const rect = carouselRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const width = rect.width;

    if (x < width / 2) {
      setCursorPosition("left");
    } else {
      setCursorPosition("right");
    }

    handleUserInteraction();
  };

  // Handle mouse leave
  const handleMouseLeave = () => {
    // Reset any state if needed
  };

  // Handle click
  const handleClick = (e: React.MouseEvent) => {
    handleUserInteraction();
    if (!carouselRef.current) return;

    const rect = carouselRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const width = rect.width;

    if (x < width / 2) {
      goToPrevSlide();
    } else {
      goToNextSlide();
    }
  };

  // Touch event handlers for swipe functionality
  const handleTouchStart = (e: React.TouchEvent) => {
    handleUserInteraction();
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;

    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe) {
      goToNextSlide();
    } else if (isRightSwipe) {
      goToPrevSlide();
    }

    setTouchStart(null);
    setTouchEnd(null);
  };

  // Simplified variants for slide animations
  const slideVariants = {
    enterFromRight: {
      x: "100%", // New slide enters from right
      opacity: 0,
    },
    enterFromLeft: {
      x: "-100%", // New slide enters from left
      opacity: 0,
    },
    center: {
      x: 0,
      opacity: 1,
      transition: {
        duration: 1.5,
        ease: "easeInOut",
      },
    },
    exitToLeft: {
      x: "-100%", // Current slide exits to leftt
      opacity: 0,
      transition: {
        duration: 1.5,
        ease: "easeInOut",
      },
    },
    exitToRight: {
      x: "100%", // Current slide exits to right
      opacity: 0,
      transition: {
        duration: 1.5,
        ease: "easeInOut",
      },
    },
  };

  // Text variants
  const textVariants = {
    enterFromRight: {
      x: "100%",
      opacity: 0,
    },
    enterFromLeft: {
      x: "-100%",
      opacity: 0,
    },
    center: {
      x: 0,
      opacity: 1,
      transition: {
        duration: 1.5,
        ease: "easeInOut",
        delay: 0.2,
      },
    },
    exitToLeft: {
      x: "-100%",
      opacity: 0,
      transition: {
        duration: 1.5,
        ease: "easeInOut",
      },
    },
    exitToRight: {
      x: "100%",
      opacity: 0,
      transition: {
        duration: 1.5,
        ease: "easeInOut",
      },
    },
  };

  // Next slide title variants - Updated for right side entry
  const nextSlideTitleVariants = {
    initial: { opacity: 0, x: 100 },
    animate: {
      opacity: 0.15,
      x: 0,
      transition: {
        duration: 1.2,
        ease: "easeOut",
      },
    },
    exit: {
      opacity: 0,
      x: -100,
      transition: {
        duration: 0.8,
        ease: "easeIn",
      },
    },
  };

  return (
    <section
      className={`${openSans.variable} overflow-hidden md:pt-8 border-gray-100`}
    >
      <div className="mx-auto box1 md:px-0 relative overflow-hidden">
        {/* Main carousel container */}
        <div
          className="relative custom-cursor mb-10 lg:mb-0"
          onClick={handleClick}
          onMouseLeave={handleMouseLeave}
          onMouseMove={handleMouseMove}
          onTouchEnd={handleTouchEnd}
          onTouchMove={handleTouchMove}
          onTouchStart={handleTouchStart}
          ref={carouselRef}
          style={{
            cursor: `url("data:image/svg+xml;utf8,<svg version='1.0' xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 129 141'><g transform='translate(64.5,70.5) rotate(${cursorRotation}) translate(-64.5,-70.5) translate(0.000000,141.000000) scale(0.100000,-0.100000)' fill='black' stroke='none'><path d='M724 1116 c-9 -23 63 -165 122 -242 30 -40 80 -91 112 -115 31 -24 60 -45 64 -48 4 -4 -178 -5 -403 -3 -388 2 -410 1 -407 -15 3 -17 29 -18 408 -18 l405 0 -60 -45 c-75 -57 -155 -155 -199 -245 -46 -92 -55 -128 -31 -123 10 2 26 27 40 61 54 131 168 265 282 329 29 16 53 35 53 41 0 7 -25 25 -55 41 -107 56 -232 203 -282 332 -25 63 -38 77 -49 50z'/></g></svg>") 50 50, auto`,
          }}
        >
          <div
            className={`${cormorant.className} relative h-[80vh] md:h-[50vh] lg:h-[60vh] 2xl:h-[70vh] overflow-hidden font-semibold `}
          >
            {/* Next slide title preview - appears on the right side, coming into view */}
            <AnimatePresence mode="wait">
              <motion.div
                animate="animate"
                className={`hidden lg:block next-slide-title`}
                exit="exit"
                initial="initial"
                key={`next-title-${currentSlide}`}
                variants={nextSlideTitleVariants}
              >
                {slides[(currentSlide + 1) % slides.length].title}
              </motion.div>
            </AnimatePresence>

            <AnimatePresence custom={direction} initial={false} mode="sync">
              <motion.div
                animate="center"
                className="absolute inset-0 w-full h-full"
                custom={direction}
                exit={direction === "next" ? "exitToLeft" : "exitToRight"}
                initial={
                  direction === "next" ? "enterFromRight" : "enterFromLeft"
                }
                key={`slide-${currentSlide}`}
                style={{
                  position: "absolute",
                  width: "100%",
                  height: "100%",
                  willChange: "transform",
                  backfaceVisibility: "hidden",
                  WebkitBackfaceVisibility: "hidden",
                }}
                variants={slideVariants}
              >
                {/* Two-column layout with text overlapping image */}
                <div className="relative h-full w-full overflow-hidden">
                  {/* Text content */}
                  <motion.div
                    animate="center"
                    className={`${cormorant.className} absolute w-full z-30 mb-4 h-full lg:pl-12 xl:pl-16 top-80 md:top-64 lg:top-24 2xl:top-48 left-0 right-0`}
                    custom={direction}
                    exit={direction === "next" ? "exitToLeft" : "exitToRight"}
                    initial={
                      direction === "next" ? "enterFromRight" : "enterFromLeft"
                    }
                    key={`text-${currentSlide}`}
                    variants={textVariants}
                  >
                    {/* Date badge with circular animation */}
                    <div className="relative inline-block md:translate-x-20 lg:translate-x-28 xl:translate-x-36 z-20 -mt-12 pb-2">
                      <motion.div
                        animate={{ opacity: 1 }}
                        className="relative flex items-center justify-center"
                        exit={{ opacity: 0 }}
                        initial={{ opacity: 0 }}
                        key={`circle-container-${currentSlide}`}
                        transition={{ duration: 0.3 }}
                      >
                        {/* SVG Elliptical Paths */}
                        <svg
                          className="absolute top-1/2 left-2/3 md:left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[103.2px] h-[52.2px]"
                          preserveAspectRatio="none"
                          viewBox="0 0 123.2 66.2"
                        >
                          <motion.path
                            animate={{
                              strokeDashoffset: 0,
                              opacity: 1,
                              transition: {
                                strokeDashoffset: {
                                  delay: 0.9,
                                  duration: 1.1,
                                  ease: "easeOut",
                                },
                                opacity: {
                                  delay: 0.9,
                                  duration: 0.8,
                                },
                              },
                            }}
                            className="text-[#D6986A]"
                            d="M5.6,53.2c10.2,8.3,32.5,12.4,55.9,12c8.2-0.1,16.1-0.9,23.3-2"
                            exit={{
                              strokeDashoffset: 350,
                              opacity: 0,
                              transition: {
                                duration: 0.3,
                              },
                            }}
                            fill="none"
                            initial={{
                              strokeDasharray: 350,
                              strokeDashoffset: 350,
                              opacity: 0,
                            }}
                            stroke="currentColor"
                            strokeWidth="2"
                          />
                          <motion.path
                            animate={{
                              strokeDashoffset: 0,
                              opacity: 1,
                              transition: {
                                strokeDashoffset: {
                                  delay: 1.1,
                                  duration: 1.1,
                                  ease: "easeOut",
                                },
                                opacity: {
                                  delay: 0.5,
                                  duration: 0.8,
                                },
                              },
                            }}
                            className="text-[#D6986A]"
                            d="M84.6,62.2c22.4-4,37.6-15.6,37.6-29.4c0-13.8-16.3-25.7-39.1-30.3c-7-1.1-14.5-1.6-22.3-1.5 c-14.7,0.3-28.1,3-39,7.3C9.1,14.3,1,23,1,32.8c0,17.9,30,29.8,62.3,30.9C70.9,63.9,78,63.4,84.6,62.2"
                            exit={{
                              strokeDashoffset: 350,
                              opacity: 0,
                              transition: {
                                duration: 0.3,
                              },
                            }}
                            fill="none"
                            initial={{
                              strokeDasharray: 350,
                              strokeDashoffset: 350,
                              opacity: 0,
                            }}
                            stroke="currentColor"
                            strokeWidth="2"
                          />
                          <motion.path
                            animate={{
                              strokeDashoffset: 0,
                              opacity: 4,
                              transition: {
                                strokeDashoffset: {
                                  delay: 1.3,
                                  duration: 1.3,
                                  ease: "easeOut",
                                },
                                opacity: {
                                  delay: 1.5,
                                  duration: 2,
                                },
                              },
                            }}
                            className="text-[#D6986A]"
                            d="M84.8,63c13.8-2.5,25.4-6.9,32.8-12.4"
                            exit={{
                              strokeDashoffset: 50,
                              opacity: 0,
                              transition: {
                                duration: 3.5,
                              },
                            }}
                            fill="none"
                            initial={{
                              strokeDasharray: 40,
                              strokeDashoffset: 40,
                              opacity: 0,
                            }}
                            stroke="currentColor"
                            strokeWidth="2"
                          />
                        </svg>

                        {/* Centered Subtitle */}
                        <motion.div
                          animate={{
                            opacity: 1,
                            y: 0,
                            transition: {
                              duration: 1.1,
                              ease: "easeOut",
                            },
                          }}
                          className=" flex items-center justify-center px-4 left-[20%] md:left-0 relative z-10"
                          exit={{
                            opacity: 0,
                            y: -20,
                            transition: {
                              duration: 1.4,
                              ease: "easeInOut",
                            },
                          }}
                          initial={{ opacity: 0, y: 20 }}
                          key={`subtitle-${currentSlide}`}
                        >
                          <span
                            className={`
                              ${openSans.className} 
                              font-medium 
                              whitespace-nowrap
                              text-center
                              uppercase
                              text-black
                              2xl:text-lg
                            `}
                          >
                            {slides[currentSlide]?.subtitle
                              .split(" ")
                              .map((part, index) => {
                                // Handle the date part
                                if (/\d+(?:st|nd|rd|th)/.test(part)) {
                                  const number = part.match(/\d+/)?.[0] || "";
                                  const num = parseInt(number);
                                  let suffix: any;

                                  if (num % 10 === 1 && num % 100 !== 11) {
                                    suffix = "st";
                                  } else if (
                                    num % 10 === 2 &&
                                    num % 100 !== 12
                                  ) {
                                    suffix = "nd";
                                  } else if (
                                    num % 10 === 3 &&
                                    num % 100 !== 13
                                  ) {
                                    suffix = "rd";
                                  } else {
                                    suffix = "th";
                                  }

                                  return (
                                    <span key={index}>
                                      {number}
                                      <sup className="text-[0.65em] ml-[1px]">
                                        {suffix}
                                      </sup>{" "}
                                    </span>
                                  );
                                }
                                // Handle non-date parts (like month)
                                return <span key={index}>{part} </span>;
                              })}
                          </span>
                        </motion.div>
                      </motion.div>
                    </div>

                    {/* Title - with overlap positioning */}
                    {slides[currentSlide].slug ? (
                      <Link href={`/blogs/${slides[currentSlide].slug}`}>
                        <h1
                          className={`
                            ${cormorant.className}
                            text-4xl md:text-6xl lg:text-[3.5rem] 2xl:text-[5rem]
                            font-semibold mb-4 
                            px-5 md:pl-20 lg:pl-36 md:pr-32 lg:pr-10
                            w-full md:w-[715px]
                            transition-colors duration-300
                            hover:text-[#D6986A] cursor-pointer
                            relative
                            z-30
                            md:pt-3
                            text-heading
                          `}
                        >
                          {slides[currentSlide].title}
                        </h1>
                      </Link>
                    ) : (
                      <h1
                        className={`
                          ${cormorant.className}
                          text-4xl md:text-6xl lg:text-[3.5rem] 2xl:text-[5rem]
                          font-semibold mb-4 
                          px-5 md:pl-20 lg:pl-36 md:pr-32 lg:pr-10
                          w-full md:w-[715px]
                          transition-colors duration-300
                          hover:text-[#D6986A] cursor-pointer
                          relative
                          z-30
                          md:pt-3
                          text-heading
                        `}
                      >
                        {slides[currentSlide].title}
                      </h1>
                    )}

                    {/* Mobile-only next slide preview (for small screens) */}
                    {/* <div className="lg:hidden relative">
                      <motion.div
                        key={`mobile-next-title-${currentSlide}`}
                        className={` hidden next-slide-title-mobile`}
                        initial={{ opacity: 0, x: 50 }}
                        animate={{
                          opacity: 0.3,
                          x: 0,
                          transition: {
                            duration: 1.2,
                            ease: "easeOut",
                          },
                        }}
                        exit={{
                          opacity: 0,
                          x: -50,
                          transition: {
                            duration: 0.8,
                            ease: "easeIn",
                          },
                        }}
                      >
                        {slides[(currentSlide + 1) % slides.length].title}
                      </motion.div>
                    </div> */}
                  </motion.div>

                  {/* Image section - Modified for overlap */}
                  <div className="absolute h-[80vh] md:h-[50vh] md:w-[550px] mx-auto lg:w-[350px] lg:h-[60vh] 2xl:h-[70vh] 2xl:w-[650px] overflow-hidden left-0 top-0 right-0">
                    <motion.div
                      animate={{
                        x: 0,
                        scale: 1,
                        opacity: 1,
                        transition: {
                          x: {
                            duration: 3.5,
                            ease: [0.16, 1, 0.3, 1],
                          },
                          scale: {
                            duration: 4,
                            ease: [0.34, 1.56, 0.64, 1],
                          },
                          opacity: {
                            duration: 2.8,
                            ease: "easeOut",
                          },
                        },
                      }}
                      className="absolute inset-0 w-full h-full"
                      exit={{
                        x: direction === "next" ? "-100%" : "100%",
                        scale: 0.7,
                        opacity: 0,
                        transition: {
                          x: {
                            duration: 3.5,
                            ease: [0.7, 0, 0.84, 0],
                          },
                          scale: {
                            duration: 4,
                            ease: [0.34, 1.56, 0.64, 1],
                          },
                          opacity: {
                            duration: 2.8,
                            ease: "easeIn",
                          },
                        },
                      }}
                      initial={{
                        x: direction === "next" ? "100%" : "-100%",
                        scale: 0.7,
                        opacity: 0,
                      }}
                      key={`image-enter-${currentSlide}`}
                      style={{
                        transformOrigin: "center center",
                        zIndex: 10,
                      }}
                    >
                      <Image
                        alt={slides[currentSlide].title}
                        className="object-cover object-center w-full h-full opacity-90"
                        height={800}
                        priority={true}
                        src={slides[currentSlide].image || "/placeholder1.svg"}
                        width={800}
                      />
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Slide Number Indicator */}
          <div
            className={`${cormorant.className} mt-2 flex justify-center items-center pt-2`}
          >
            <motion.span
              animate={{
                opacity: 1,
                transition: { duration: 1.2, delay: 0.8 },
              }}
              className={`text-base md:text-2xl font-semibold`}
              initial={{ opacity: 0 }}
              key={`number-${currentSlide}`}
            >
              {slides[currentSlide].slideNumber}
            </motion.span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
