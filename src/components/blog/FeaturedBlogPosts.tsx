"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type React from "react";
import { useEffect, useState } from "react";
import { cormorant } from "@/app/fonts";
import axiosInstance from "@/config/axios";
import ShareModal from "../shared/ShareModal";
import CustomArrow from "../ui/CustomArrow";
import { DateBadge } from "../ui/DateBadge";

const ReadMoreLink: React.FC<{ href: string }> = ({ href }) => {
  return (
    <Link className="inline-flex items-center group" href={href}>
      <span className="text-sm font-medium tracking-[0.15em] uppercase text-black group-hover:text-[#D6986A] transition-colors duration-300 flex items-center">
        Read More
        <CustomArrow className="ml-2" direction="left" size="xlarge" />
      </span>
    </Link>
  );
};

interface MainPostCardProps {
  date: string;
  title: string;
  description: string;
  imageUrl: string;
  href: string;
  category: string;
}

const truncateToWords = (text: string, wordLimit: number): string => {
  const words = text.split(" ");
  if (words.length <= wordLimit) return text;
  return `${words.slice(0, wordLimit).join(" ")}...`;
};

const MainPostCard: React.FC<MainPostCardProps> = ({
  date,
  title,
  description,
  imageUrl,
  href,
  category,
}) => {
  const creationDate = new Date(date);
  const router = useRouter();
  const day = creationDate.getDate().toString().padStart(2, "0");
  const month = creationDate
    .toLocaleString("en-US", { month: "short" })
    .toUpperCase();

  return (
    <div
      className="flex flex-col group cursor-pointer"
      onClick={() => router.push(href)}
    >
      {/* Image Section */}
      <div
        className="relative w-full overflow-hidden"
        style={{ aspectRatio: "1400/1000" }}
      >
        <div className="absolute inset-0 overflow-hidden">
          <Image
            alt={title}
            className="object-cover transition-transform duration-700 ease-out -translate-x-1 scale-[1.05] hover:translate-x-1 w-full h-full"
            fill
            priority
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 800px"
            src={imageUrl}
          />
        </div>

        {/* Left gradient overlay for category - more subtle blend */}
        <div className="absolute left-0 top-0 h-full w-32 bg-gradient-to-r from-black/50 via-black/15 to-transparent pointer-events-none" />

        {/* Category label */}
        {category && (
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
        )}

        {/* Right gradient overlay for share button - more subtle blend */}
        <div className="absolute right-0 top-0 h-32 w-32 bg-gradient-to-bl from-transparent to-transparent pointer-events-none group-hover:from-black/30 group-hover:via-black/0 group-hover:to-transparent transition-all duration-500" />
        <ShareModal href={href} imageUrl={imageUrl} title={title} />
      </div>

      {/* Content Section with Date and Title side by side */}
      <div className="mt-4 flex flex-col sm:flex-row gap-6">
        {/* Date Badge */}
        <div className="flex-shrink-0 mt-2">
          <DateBadge date={day} month={month} />
        </div>

        {/* Title and Content */}
        <div className="flex-grow flex flex-col justify-between min-h-[180px]">
          <div>
            <h2
              className={`${cormorant.className} text-3xl font-semibold cursor-pointer mb-4 text-heading`}
            >
              <span className="bg-left-bottom bg-gradient-to-r from-black to-black bg-[length:0%_2px] bg-no-repeat group-hover:bg-[length:100%_2px] transition-all duration-500 ease-out">
                {title}
              </span>
            </h2>
            <p className="text-[#7f7f7f] text-base leading-relaxed mb-6">
              {truncateToWords(description, 20)}
            </p>
          </div>
          <div className="mt-auto">
            <ReadMoreLink href={href} />
          </div>
        </div>
      </div>
    </div>
  );
};

const FeaturedBlogPosts: React.FC = () => {
  const [featuredBlogs, setFeaturedBlogs] = useState<
    (TBlog & { featured?: boolean })[]
  >([]);

  useEffect(() => {
    axiosInstance
      .get("/public/blogs")
      .then(({ data }) => {
        const featured = data.data.filter(
          (blog: TBlog & { isFeatured?: boolean }) => blog.isFeatured === true
        );
        // If no featured blogs, showing first 2 blogs
        setFeaturedBlogs(
          featured.length > 0 ? featured : data.data.slice(0, 2)
        );
      })
      .catch(console.error);
  }, []);

  return (
    <div className=" mx-auto pt-16 pb-12 box2">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {featuredBlogs.map((blog) => (
          <MainPostCard
            category={blog.categories?.map((cat: any) => cat.title).join(", ")}
            date={blog.createdAt}
            description={blog.subtitle}
            href={`/blogs/${blog.slug}`}
            imageUrl={blog.thumbnail}
            key={blog.slug}
            title={blog.title}
          />
        ))}
      </div>
    </div>
  );
};

export default FeaturedBlogPosts;
