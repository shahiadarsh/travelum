"use client";

import { Cormorant_Garamond } from "next/font/google";

import Image from "next/image";
import Link from "next/link";
import type React from "react";
import { DateBadge } from "../ui/DateBadge";

interface BlogPostCardProps {
  category: string;
  date: string;
  month: string;
  title: string;
  imageUrl: string;
  href: string;
}

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-cormorant",
});

// Compact version of BlogPost as a card
const BlogPostCard: React.FC<BlogPostCardProps> = ({
  category,
  date,
  month,
  title,
  imageUrl,
  href,
}) => (
  <Link href={href} className="group block">
    <div className="overflow-hidden">
      {/* Image with overlays */}
      <div className="relative mb-6">
        <div
          className=" min-w-full "
          style={{
            aspectRatio: "19/20", // Adjusted for larger images
          }}
        >
          <div className="overflow-hidden w-fit">
            <Image
              src={imageUrl || "/placeholder.svg"}
              alt={title}
              fill
              className="object-cover transition-transform duration-700 ease-out -translate-x-1 scale-[1.05] hover:translate-x-1 w-full aspect-square"
              priority
            />
          </div>
          {/* Left gradient overlay for category - more subtle blend */}
          <div className="absolute left-0 top-0 h-full w-32 bg-gradient-to-r from-black/50 via-black/25 to-transparent pointer-events-none" />

          {/* Category label */}
          <div className="absolute left-0 top-0 h-full flex items-start z-10">
            <div className="bg-transparent p-2 relative group/category">
              <span
                className="text-white text-base tracking-widest font-opensans font-medium relative cursor-pointer drop-shadow-md"
                style={{
                  writingMode: "vertical-lr",
                  transform: "rotate(180deg)",
                  letterSpacing: "0.15em",
                }}
              >
                {category.toUpperCase()}
                <span
                  className="absolute left-[-4px] top-0 w-[1px] h-full bg-white transform origin-top scale-y-0 group-hover/category:scale-y-100 transition-transform duration-300"
                  style={{
                    transformOrigin: "top",
                  }}
                />
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Content container */}
      <div className="pr-3 pb-6">
        <div className="grid lg:grid-cols-[1fr_3fr] gap-5">
          {/* Date Badge */}
          <div className="flex-shrink-0 mt-2 ml-1">
            <DateBadge month={month} date={date} />
          </div>

          {/* Title */}
          <div className="w-full flex-flex-col gap-2">
            <h2
              className={`${cormorant.className} text-4xl font-semibold flex-grow`}
            >
              <span className="bg-left-bottom bg-gradient-to-r from-black to-black bg-[length:0%_2px] bg-no-repeat group-hover:bg-[length:100%_2px] transition-all duration-500 ease-out">
                {title}
              </span>
            </h2>
            <p className="mt-3 text-[#7f7f7f]">
              Lorem ipsum dolor sit amet consectetur, adipisicing elit. Rem,
              beatae. Lorem, ipsum dolor.
            </p>
          </div>
        </div>
      </div>
    </div>
  </Link>
);

// Sample blog post data - 6 posts
const blogPosts: BlogPostCardProps[] = [
  {
    category: "Lifestyle",
    date: "13",
    month: "JAN",
    title: "Ten world’s top stock photo models",
    imageUrl: "/couple-table.jpg",
    href: "/blog/what-does-it-take-to-be-a-model",
  },
  {
    category: "Lifestyle",
    date: "25",
    month: "FEB",
    title: "How to plan a stylized photo shoot",
    imageUrl: "/girl-jacket.jpg",
    href: "/blog/must-visit-destinations-southeast-asia",
  },
  {
    category: "ART",
    date: "08",
    month: "MAR",
    title: "Drawing: online art competition, saatchi art style",
    imageUrl: "/whale-art.jpg",
    href: "/blog/spring-fashion-trends",
  },
];

// Grid component with wider cards
const BlogPostGridRect: React.FC = () => {
  return (
    <div className="w-[95%] mx-auto px-4 lg:px-0 pb-12 pt-3 md:py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10">
        {blogPosts.map((post, index) => (
          <BlogPostCard
            key={index}
            category={post.category}
            date={post.date}
            month={post.month}
            title={post.title}
            imageUrl={post.imageUrl}
            href={post.href}
          />
        ))}
      </div>
    </div>
  );
};

export default BlogPostGridRect;
