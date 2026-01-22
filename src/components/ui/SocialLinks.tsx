// components/ui/SocialLinks.tsx

import { motion } from "framer-motion";

export function SocialLinks() {
  return (
    <>
      {/* FB */}
      <div className="cursor-pointer relative px-4 py-0.5">
        <span className="relative z-10 text-sm tracking-wider font-medium">
          FB
        </span>
        <svg
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[calc(100%+16px)] h-[calc(100%+12px)]"
          preserveAspectRatio="none"
          viewBox="0 0 100 40"
        >
          <motion.path
            className="text-[#D6986A]"
            d="M5,20 Q25,20 50,20 T95,20"
            fill="none"
            initial={{ pathLength: 0, opacity: 0 }}
            stroke="currentColor"
            strokeWidth="1"
            transition={{ duration: 0.3 }}
            whileHover={{ pathLength: 1, opacity: 1 }}
          />
          <motion.path
            className="text-[#D6986A]"
            d="M95,20 Q75,40 50,40 T5,20 T50,0 T95,20"
            fill="none"
            initial={{ pathLength: 0, opacity: 0 }}
            stroke="currentColor"
            strokeWidth="1"
            transition={{ duration: 0.5, delay: 0.1 }}
            whileHover={{ pathLength: 1, opacity: 1 }}
          />
        </svg>
      </div>

      {/* TW */}
      <div className="cursor-pointer relative px-4 py-0.5">
        <span className="relative z-10 text-sm tracking-wider font-medium">
          TW
        </span>
        <svg
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[calc(100%+16px)] h-[calc(100%+12px)]"
          preserveAspectRatio="none"
          viewBox="0 0 100 40"
        >
          <motion.path
            className="text-[#D6986A]"
            d="M5,20 Q25,20 50,20 T95,20"
            fill="none"
            initial={{ pathLength: 0, opacity: 0 }}
            stroke="currentColor"
            strokeWidth="1"
            transition={{ duration: 0.3 }}
            whileHover={{ pathLength: 1, opacity: 1 }}
          />
          <motion.path
            className="text-[#D6986A]"
            d="M95,20 Q75,40 50,40 T5,20 T50,0 T95,20"
            fill="none"
            initial={{ pathLength: 0, opacity: 0 }}
            stroke="currentColor"
            strokeWidth="1"
            transition={{ duration: 0.5, delay: 0.1 }}
            whileHover={{ pathLength: 1, opacity: 1 }}
          />
        </svg>
      </div>

      {/* IG */}
      <div className="cursor-pointer relative px-4 py-0.5">
        <span className="relative z-10 text-sm tracking-wider font-medium">
          IG
        </span>
        <svg
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[calc(100%+16px)] h-[calc(100%+12px)]"
          preserveAspectRatio="none"
          viewBox="0 0 100 40"
        >
          <motion.path
            className="text-[#D6986A]"
            d="M5,20 Q25,20 50,20 T95,20"
            fill="none"
            initial={{ pathLength: 0, opacity: 0 }}
            stroke="currentColor"
            strokeWidth="1"
            transition={{ duration: 0.3 }}
            whileHover={{ pathLength: 1, opacity: 1 }}
          />
          <motion.path
            className="text-[#D6986A]"
            d="M95,20 Q75,40 50,40 T5,20 T50,0 T95,20"
            fill="none"
            initial={{ pathLength: 0, opacity: 0 }}
            stroke="currentColor"
            strokeWidth="1"
            transition={{ duration: 0.5, delay: 0.1 }}
            whileHover={{ pathLength: 1, opacity: 1 }}
          />
        </svg>
      </div>

      {/* PN */}
      <div className="cursor-pointer relative px-4 py-0.5">
        <span className="relative z-10 text-sm tracking-wider font-medium">
          PN
        </span>
        <svg
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[calc(100%+16px)] h-[calc(100%+12px)]"
          preserveAspectRatio="none"
          viewBox="0 0 100 40"
        >
          <motion.path
            className="text-[#D6986A]"
            d="M5,20 Q25,20 50,20 T95,20"
            fill="none"
            initial={{ pathLength: 0, opacity: 0 }}
            stroke="currentColor"
            strokeWidth="1"
            transition={{ duration: 0.3 }}
            whileHover={{ pathLength: 1, opacity: 1 }}
          />
          <motion.path
            className="text-[#D6986A]"
            d="M95,20 Q75,40 50,40 T5,20 T50,0 T95,20"
            fill="none"
            initial={{ pathLength: 0, opacity: 0 }}
            stroke="currentColor"
            strokeWidth="1"
            transition={{ duration: 0.5, delay: 0.1 }}
            whileHover={{ pathLength: 1, opacity: 1 }}
          />
        </svg>
      </div>
    </>
  );
}
