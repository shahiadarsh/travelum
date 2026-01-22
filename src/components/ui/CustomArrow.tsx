import type React from "react";
import { cn } from "@/lib/utils";

interface CustomArrowProps {
  direction?: "left" | "right";
  width?: number;
  height?: number;
  className?: string;
  onClick?: (event: React.MouseEvent<SVGSVGElement>) => void;
  size?: "small" | "medium" | "large" | "xlarge";
}

const sizes = {
  small: { width: 14, height: 14 }, // Adjusted sizes to be smaller
  medium: { width: 16, height: 16 },
  large: { width: 44, height: 44 },
  xlarge: { width: 50, height: 50 },
};

const CustomArrow: React.FC<CustomArrowProps> = ({
  width,
  height,
  className = "",
  onClick,
  size = "medium", // Changed default to medium
}) => {
  const dimensions = width && height ? { width, height } : sizes[size];
  return (
    <div className="group-hover:scale-x-[1.3] transition-transform">
      <svg
        className={cn(className)}
        height={dimensions.height}
        onClick={onClick}
        viewBox="0 0 129 141"
        width={dimensions.width}
        xmlns="http://www.w3.org/2000/svg"
      >
        <g
          fill="currentColor"
          stroke="none"
          transform="translate(0.000000,141.000000) scale(0.100000,-0.100000)"
        >
          <path d="M724 1116 c-9 -23 63 -165 122 -242 30 -40 80 -91 112 -115 31 -24 60 -45 64 -48 4 -4 -178 -5 -403 -3 -388 2 -410 1 -407 -15 3 -17 29 -18 408 -18 l405 0 -60 -45 c-75 -57 -155 -155 -199 -245 -46 -92 -55 -128 -31 -123 10 2 26 27 40 61 54 131 168 265 282 329 29 16 53 35 53 41 0 7 -25 25 -55 41 -107 56 -232 203 -282 332 -25 63 -38 77 -49 50z" />
        </g>
      </svg>
    </div>
  );
};

export default CustomArrow;
