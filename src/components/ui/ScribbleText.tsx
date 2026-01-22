import { motion } from "framer-motion";
import type React from "react";
import { useState } from "react";

interface ScribbleTextProps {
  children: React.ReactNode;
  className?: string;
  textClassName?: string;
  strokeColor?: string;
  strokeWidth?: number;
  animateOnHover?: boolean;
  autoAnimate?: boolean;
  animationKey?: string | number; // For triggering re-animation
  scribbleDuration?: number; // Specifically for scribble/stroke animation
}

const ScribbleText: React.FC<ScribbleTextProps> = ({
  children,
  className = "",
  textClassName = "",
  strokeColor = "#D6986A",
  strokeWidth = 1.5,
  animateOnHover = true,
  autoAnimate = false,
  animationKey = 0,
  scribbleDuration = 0.5, // Default fast duration for scribble only
}) => {
  const [isHovered, setIsHovered] = useState(false);

  // Animation variants for paths
  const pathVariants = {
    hidden: {
      strokeDasharray: 350,
      strokeDashoffset: 350,
      opacity: 0,
    },
    visible: (delay: number) => ({
      strokeDashoffset: 0,
      opacity: 1,
      transition: {
        strokeDashoffset: {
          delay: delay,
          duration: scribbleDuration, // Only affects scribble animation
          ease: "easeOut",
        },
        opacity: {
          delay: delay,
          duration: scribbleDuration * 0.1, // Opacity for scribble only
        },
      },
    }),
    exit: {
      strokeDashoffset: 350,
      opacity: 0,
      transition: {
        duration: scribbleDuration * 0.6, // Exit animation for scribble only
      },
    },
  };

  // Text animation variants - keep these fast for responsiveness
  const textVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.3, // Keep text animation fast regardless of scribbleDuration
        ease: "easeOut",
      },
    },
    exit: {
      opacity: 0,
      y: -20,
      transition: {
        duration: 0.2, // Keep text exit fast
        ease: "easeInOut",
      },
    },
  };

  const shouldAnimate = autoAnimate || (animateOnHover && isHovered);

  return (
    <motion.div
      animate={{ opacity: 1 }}
      className={`relative inline-block cursor-pointer ${className}`}
      exit={{ opacity: 0 }}
      initial={{ opacity: 0 }}
      key={`scribble-container-${animationKey}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      transition={{ duration: 0.3 }}
    >
      {/* SVG Animation */}
      <svg
        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] z-0"
        preserveAspectRatio="xMidYMid meet"
        style={{ shapeRendering: "geometricPrecision" }}
        viewBox="0 0 123.2 66.2"
      >
        <motion.path
          animate={shouldAnimate ? "visible" : "hidden"}
          custom={0.01}
          d="M5.6,53.2c10.2,8.3,32.5,12.4,55.9,12c8.2-0.1,16.1-0.9,23.3-2"
          exit="exit"
          fill="none"
          initial={
            autoAnimate ? "hidden" : shouldAnimate ? "visible" : "hidden"
          }
          stroke={strokeColor}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={strokeWidth}
          style={{ vectorEffect: "non-scaling-stroke" }} // delay
          variants={pathVariants}
        />
        <motion.path
          animate={shouldAnimate ? "visible" : "hidden"}
          custom={0.1}
          d="M84.6,62.2c22.4-4,37.6-15.6,37.6-29.4c0-13.8-16.3-25.7-39.1-30.3c-7-1.1-14.5-1.6-22.3-1.5 c-14.7,0.3-28.1,3-39,7.3C9.1,14.3,1,23,1,32.8c0,17.9,30,29.8,62.3,30.9C70.9,63.9,78,63.4,84.6,62.2"
          exit="exit"
          fill="none"
          initial={
            autoAnimate ? "hidden" : shouldAnimate ? "visible" : "hidden"
          }
          stroke={strokeColor}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={strokeWidth}
          style={{ vectorEffect: "non-scaling-stroke" }} // delay
          variants={pathVariants}
        />
        <motion.path
          animate={shouldAnimate ? "visible" : "hidden"}
          custom={0.3}
          d="M84.8,63c13.8-2.5,25.4-6.9,32.8-12.4"
          exit="exit"
          fill="none"
          initial={
            autoAnimate ? "hidden" : shouldAnimate ? "visible" : "hidden"
          }
          stroke={strokeColor}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={strokeWidth}
          style={{ vectorEffect: "non-scaling-stroke" }} // delay
          variants={pathVariants}
        />
      </svg>

      {/* Animated Text */}
      <motion.span
        animate={autoAnimate ? "visible" : "visible"}
        className={`relative z-10 flex items-center justify-center ${textClassName}`}
        exit="exit"
        initial={autoAnimate ? "hidden" : "visible"}
        key={`text-${animationKey}`}
        variants={textVariants}
      >
        {children}
      </motion.span>
    </motion.div>
  );
};

export default ScribbleText;
