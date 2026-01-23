"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { cormorant } from "@/app/fonts";
import { images } from "@/assets/images";
import BlogPosts from "@/components/blog/BlogPosts";
import FeaturedMagazines from "@/components/magazine/FeaturedMagazines";
import MagazineBanner from "@/components/magazine/MagazineBanner";
import MagazinePosts from "@/components/magazine/MagazinePosts";
import { SpinningText } from "@/components/magazine/SpinningText";
import { VideoBanner } from "@/components/magazine/VideoBanner";
import Header from "@/components/shared/Header";
import CustomArrow from "@/components/ui/CustomArrow";
import axiosInstance from "@/config/axios";

export default function EnhancedMagazineLayout() {
  const heroRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const [latestMagazine, setLatestMagazine] = useState<string>("");

  useEffect(() => {
    const fetchLatestMagazine = async () => {
      try {
        const { data } = await axiosInstance.get("/public/magazines?limit=1");
        if (data.success && data.data.length > 0) {
          // Get the latest magazine (first one in the array)
          setLatestMagazine(data.data[0].slug);
        }
      } catch (error) {
        console.error("Error fetching latest magazine:", error);
      }
    };
    fetchLatestMagazine();
  }, []);

  return (
    <div className="relative w-full">
      {/* Hero Section - Using fixed height instead of h-screen */}
      <section
        className="relative w-full h-[22rem] md:h-[30rem] lg:h-[28rem] overflow-hidden bg-[#f0eee9]"
        ref={heroRef}
      >
        {/* Main image container - Full height of section */}
        <div className="relative w-full h-full">
          {/* Image */}
          <Image
            alt="Magazine cover"
            className="object-cover"
            fill
            priority
            src={images.magazineGallery}
          />

          <div
            className="hidden sm:block absolute -right-12 lg:right-28 -top-30 h-full pointer-events-none z-10"
            style={{ width: "200px" }}
          >
            <SpinningText
              className={`${cormorant.className} text-white`}
              text="TRAVELUM CREATIVE MAGAZINE & BLOG THEME * CHECK OUT NEW ISSUE #24 • "
              textSize="text-6xl lg:text-8xl"
            />
          </div>
          {/* Center text overlay */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
            <h1
              className={`tracking-wide text-6xl md:text-[80px] ${cormorant.className}`}
            >
              Issue #24
            </h1>
            <div className="flex items-center mt-4 cursor-pointer group">
              <Link
                className="inline-flex items-center group"
                href={latestMagazine ? `/magazine/${latestMagazine}` : "#"}
              >
                <span className="text-sm font-medium uppercase text-white  flex items-center">
                  Find Out More
                  <CustomArrow direction="left" size="xlarge" />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Fixed header with fade effect */}
      <div ref={headerRef}>
        <Header isStatic={true} />
      </div>

      {/* Content Sections */}
      <section className="bg-white" id="about">
        <FeaturedMagazines />
      </section>

      <section className="py-5" id="issues">
        <MagazinePosts />
      </section>

      <section className="py-5" id="subscribe">
        <MagazineBanner />
      </section>

      <section className="bg-white py-8">
        <div className="text-center mb-12">
          <h2
            className={`${cormorant.className} text-4xl 2xl:text-5xl font-semibold mb-4 text-heading`}
          >
            Explore Our Blogs
          </h2>
          <div className="w-24 h-1 rounded-full bg-[#D6986A] mx-auto"></div>
        </div>
        <BlogPosts limit={3} showViewAll={true} />
      </section>

      <section className="w-[95%] mx-auto px-4 lg:px-0 pb-12 pt-3 md:py-12">
        <VideoBanner />
      </section>
    </div>
  );
}
