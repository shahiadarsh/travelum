"use client";

import { useEffect, useState } from "react";
import Scribble from "./Scribble";

export default function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);
  const [isDarkBackground, setIsDarkBackground] = useState(false);

  const handleScroll = () => {
    if (window.scrollY > 300) {
      setIsVisible(true);

      const element = document.elementFromPoint(
        window.innerWidth - 100,
        window.innerHeight - 100
      );
      if (element) {
        const bgColor = window.getComputedStyle(element).backgroundColor;
        const isDark =
          bgColor.includes("rgb(0, 0, 0)") || element.closest("footer");
        setIsDarkBackground(!!isDark);
      }
    } else {
      setIsVisible(false);
    }
  };

  // Set up scroll event listener
  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Scroll to top function
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <button
      aria-label="Scroll to top"
      className={`${
        isVisible ? "opacity-100" : "opacity-0"
      } fixed bottom-6 right-6 transition-all duration-300 z-50 ${
        isDarkBackground ? "text-white" : "text-gray-900"
      }`}
      onClick={scrollToTop}
    >
      <Scribble>TOP</Scribble>
    </button>
  );
}
