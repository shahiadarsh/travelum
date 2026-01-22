"use client";

import React from "react";
import { cormorant } from "@/app/fonts";

export const SpinningText = ({
  text = "SPINNING TEXT WHEEL • ",
  textSize = "text-lg",
  className = "",
}) => {
  const [isMounted, setIsMounted] = React.useState(false);
  const [windowWidth, setWindowWidth] = React.useState(1024);

  React.useEffect(() => {
    setIsMounted(true);
    setWindowWidth(window.innerWidth);

    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  if (!isMounted) {
    return (
      <div
        className={`relative ${className}`}
        style={{ width: 480, height: 480 }}
      />
    );
  }
  const getRadius = () => {
    const baseRadius = 60;
    const textLengthMultiplier = text.length * 6;
    const isMobile = windowWidth < 768;
    const mobileAdjustment = isMobile ? 0.7 : 1;

    const sizeMultiplier = textSize.includes("xs")
      ? 0.5
      : textSize.includes("sm")
        ? 0.7
        : textSize.includes("base")
          ? 1
          : textSize.includes("lg")
            ? 1.5
            : textSize.includes("xl") && !textSize.includes("2xl")
              ? 2
              : textSize.includes("2xl")
                ? 2.5
                : textSize.includes("3xl")
                  ? 3.5
                  : textSize.includes("4xl")
                    ? 4.5
                    : textSize.includes("5xl")
                      ? 5.5
                      : textSize.includes("6xl")
                        ? 6.5
                        : textSize.includes("7xl")
                          ? 7.5
                          : textSize.includes("8xl")
                            ? 8.5
                            : textSize.includes("9xl")
                              ? 9.5
                              : 1;

    return baseRadius + textLengthMultiplier * sizeMultiplier * mobileAdjustment;
  };

  const radius = getRadius();
  const diameter = radius * 2;

  // Split text into individual characters
  const chars = text.split("");

  // Calculate the angle between each character
  const angleStep = 360 / chars.length;

  return (
    <div
      className={`relative ${className}`}
      style={{ width: diameter, height: diameter }}
    >
      <div
        className={`absolute inset-0 ${cormorant.className}`}
        style={{
          animation: "spin 20s linear infinite reverse",
          transformOrigin: "center",
        }}
      >
        {chars.map((char, index) => {
          const angle = index * angleStep;
          const radian = (angle * Math.PI) / 180;
          const x = radius + radius * Math.cos(radian - Math.PI / 2);
          const y = radius + radius * Math.sin(radian - Math.PI / 2);

          return (
            <span
              className={`absolute ${textSize} select-none`}
              key={index}
              style={{
                left: `${x.toFixed(3)}px`,
                top: `${y.toFixed(3)}px`,
                transform: `translate(-50%, -50%) rotate(${angle.toFixed(3)}deg)`,
                transformOrigin: "center",
              }}
            >
              {char}
            </span>
          );
        })}
      </div>
    </div>
  );
};
