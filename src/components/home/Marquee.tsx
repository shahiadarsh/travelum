"use client";
import type React from "react";
import { useEffect, useRef } from "react";
import { cormorant } from "@/app/fonts";

interface BillboardMarqueeProps {
  text?: string;
  speed?: number;
  backgroundColor?: string;
  textColor?: string;
  borderColor?: string;
}

const BillboardMarquee: React.FC<BillboardMarqueeProps> = ({
  text = "Discover the world with Travelum  Your guide to travel, fashion, and lifestyle",
  speed = 25,
  textColor = "#D6986A",
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!scrollRef.current || !contentRef.current) return;

    // Clone the content multiple times for smoother loop
    const content = contentRef.current;
    const totalWidth = content.offsetWidth;

    // Create multiple clones based on viewport width
    const numberOfClones = Math.ceil((window.innerWidth * 2) / totalWidth) + 1;

    for (let i = 0; i < numberOfClones; i++) {
      const clone = content.cloneNode(true) as HTMLDivElement;
      scrollRef.current.appendChild(clone);
    }

    let animationId: number;
    let startTime: number;
    let position = 0;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;

      // Smoother animation with improved calculation
      position = (position - (elapsed * speed) / 2000) % totalWidth;

      if (scrollRef.current) {
        scrollRef.current.style.transform = `translateX(${position}px)`;
      }

      startTime = timestamp;
      animationId = requestAnimationFrame(animate);
    };

    animationId = requestAnimationFrame(animate);

    // Cleanup function
    return () => {
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
    };
  }, [speed]);

  return (
    <div
      className={`relative w-full overflow-hidden pt-12 pb-4 ${cormorant.variable}`}
      style={{
        backgroundColor: "transparent",
      }}
    >
      <div className="absolute left-0 top-0 bottom-0 w-32 z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-32 z-10 pointer-events-none" />

      {/* Scrolling content with improved typography */}
      <div className="overflow-hidden">
        <div
          className="inline-block whitespace-nowrap"
          ref={scrollRef}
          style={{ willChange: "transform" }} // Performance optimization
        >
          <div className="inline-block" ref={contentRef}>
            <span
              className="text-5xl lg:text-7xl 2xl:text-8xl font-cormorant tracking-wide px-12 uppercase"
              style={{
                color: textColor,
                textShadow:
                  "1px 1px 2px rgba(255, 255, 255, 0.8), -1px -1px 2px rgba(255, 255, 255, 0.8)",
              }}
            >
              {text}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BillboardMarquee;
