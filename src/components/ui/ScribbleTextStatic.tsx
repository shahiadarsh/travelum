import type React from "react";

interface ScribbleTextStaticProps {
  children: React.ReactNode;
  className?: string;
  textClassName?: string;
  strokeColor?: string;
  strokeWidth?: number;
}

const ScribbleTextStatic: React.FC<ScribbleTextStaticProps> = ({
  children,
  className = "",
  textClassName = "",
  strokeColor = "#D6986A",
  strokeWidth = 1.5,
}) => {
  return (
    <div className={`relative inline-block ${className}`}>
      {/* Static SVG */}
      <svg
        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] z-0"
        preserveAspectRatio="xMidYMid meet"
        style={{ shapeRendering: "geometricPrecision" }}
        viewBox="0 0 123.2 66.2"
      >
        <path
          d="M5.6,53.2c10.2,8.3,32.5,12.4,55.9,12c8.2-0.1,16.1-0.9,23.3-2"
          fill="none"
          stroke={strokeColor}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={strokeWidth}
          style={{ vectorEffect: "non-scaling-stroke" }}
        />
        <path
          d="M84.6,62.2c22.4-4,37.6-15.6,37.6-29.4c0-13.8-16.3-25.7-39.1-30.3c-7-1.1-14.5-1.6-22.3-1.5 c-14.7,0.3-28.1,3-39,7.3C9.1,14.3,1,23,1,32.8c0,17.9,30,29.8,62.3,30.9C70.9,63.9,78,63.4,84.6,62.2"
          fill="none"
          stroke={strokeColor}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={strokeWidth}
          style={{ vectorEffect: "non-scaling-stroke" }}
        />
        <path
          d="M84.8,63c13.8-2.5,25.4-6.9,32.8-12.4"
          fill="none"
          stroke={strokeColor}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={strokeWidth}
          style={{ vectorEffect: "non-scaling-stroke" }}
        />
      </svg>

      {/* Static Text */}
      <span
        className={`relative z-10 flex items-center justify-center ${textClassName}`}
      >
        {children}
      </span>
    </div>
  );
};

export default ScribbleTextStatic;
