"use client";

import Image from "next/image";
import { useState } from "react";
import { cormorant } from "@/app/fonts";
import CustomArrow from "../ui/CustomArrow";

export function VideoBanner() {
  const [showVideo, setShowVideo] = useState(false);

  const handleVideoClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setShowVideo(true);
  };

  return (
    <div className="relative h-[85vh] md:h-[55vh] lg:h-[100vh] mb-8 overflow-hidden sm:px-4 lg:px-4">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          alt="Fashion models in neutral tones"
          className="object-cover"
          fill
          priority
          src="/magzine/magzine-watch-video.jpg"
        />
      </div>

      {/* Content Overlay */}
      <div className="flex relative z-10 flex-col items-center justify-center h-full text-center">
        <h1
          className={`${cormorant.className} text-6xl md:text-7xl lg:text-6xl text-white max-w-3xl lg:max-w-full`}
        >
          READ UP ON THE LATEST LIFESTYLE
          <br />
          AND ART NEWS & TIPS
        </h1>

        <div className="mt-5">
          <button
            className="inline-flex items-center group"
            onClick={handleVideoClick}
          >
            <span className="uppercase text-white flex items-center">
              Watch Full Video
              <CustomArrow className="ml-2" direction="left" size="xlarge" />
            </span>
          </button>
        </div>
      </div>

      {/* Video Popup */}
      {showVideo && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50">
          <div className="relative w-full max-w-4xl mx-4">
            <button
              className="absolute -top-10 right-0 text-white text-2xl hover:text-gray-300"
              onClick={() => setShowVideo(false)}
            >
              ✕
            </button>
            <div
              className="relative w-full"
              style={{ paddingBottom: "56.25%" }}
            >
              <iframe
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 w-full h-full"
                frameBorder="0"
                src="https://youtu.be/R3GfuzLMPkA?si=nGUTMKtSamJpF1yP"
                title="Roll"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
