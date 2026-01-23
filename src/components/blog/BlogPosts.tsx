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

interface BlogPostCardProps {
  category: string | string[];
  date: string;
  title: string;
  imageUrl: string;
  href: string;
  scale?: number;
  subtitle: string;
}

// Compact version of BlogPost as a card
export const BlogPostCard: React.FC<BlogPostCardProps> = ({
  category,
  date,
  title,
  imageUrl,
  href,
  scale = 1,
}) => {
  const creationDate = new Date(date);
  const day = creationDate.getDate().toString().padStart(2, "0");
  const month = creationDate
    .toLocaleString("en-US", { month: "short" })
    .toUpperCase();

  const isSharing = false;

  const router = useRouter();

  return (
    <div
      className="group block w-full cursor-pointer"
      onClick={() => {
        // Save current page number to localStorage before navigation
        if (
          typeof window !== "undefined" &&
          window.location.pathname === "/blogs"
        ) {
          const urlParams = new URLSearchParams(window.location.search);
          const page = urlParams.get("page") || "1";
          localStorage.setItem("blogListingPage", page);
        }
        router.push(href);
      }}
      style={{ scale }}
    >
      {/* Image with overlays */}
      <div className="relative mb-6">
        <div
          className="w-full relative overflow-hidden"
          style={{
            aspectRatio: "1400/1000",
          }}
        >
          <div className="absolute inset-0 overflow-hidden">
            <Image
              alt={title}
              className={`-translate-x-1 h-full w-full scale-[1.05] object-cover transition-transform duration-700 ease-out hover:translate-x-1 ${isSharing ? "blur-sm" : ""
                }`}
              fill
              priority
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px"
              src={imageUrl || "/placeholder.svg"}
            />
            {isSharing && (
              <div className="absolute inset-0 z-10 bg-black bg-opacity-30" />
            )}
          </div>
          {/* Left gradient overlay for category - more subtle blend */}
          <div className="absolute left-0 top-0 h-full w-32 bg-gradient-to-r from-black/50 via-black/15 to-transparent pointer-events-none" />

          {/* Category label */}
          {category && (
            <div className="absolute top-0 left-0 h-full flex items-start z-10">
              <div className="group/category relative bg-transparent p-2 h-full">
                {Array.isArray(category) ? (
                  <div
                    className="flex gap-4 h-full overflow-x-auto scrollbar-hide"
                    style={{
                      writingMode: "vertical-lr",
                      transform: "rotate(180deg)",
                      scrollbarWidth: "none",
                      msOverflowStyle: "none",
                      maxWidth: "60px",
                    }}
                  >
                    {category.map((cat, index) => (
                      <span
                        key={index}
                        className="relative cursor-pointer font-medium font-opensans text-base text-white tracking-widest whitespace-nowrap flex-shrink-0 drop-shadow-md"
                        style={{
                          letterSpacing: "0.15em",
                        }}
                      >
                        {cat.toUpperCase()}
                        <span
                          className="absolute top-0 left-[-4px] h-full w-[1px] origin-top scale-y-0 transform bg-white transition-transform duration-300 group-hover/category:scale-y-100"
                          style={{
                            transformOrigin: "top",
                          }}
                        />
                      </span>
                    ))}
                  </div>
                ) : (
                  <span
                    className="relative cursor-pointer font-medium font-opensans text-base text-white tracking-widest drop-shadow-md"
                    style={{
                      writingMode: "vertical-lr",
                      transform: "rotate(180deg)",
                      letterSpacing: "0.15em",
                    }}
                  >
                    {category.toUpperCase()}
                    <span
                      className="absolute top-0 left-[-4px] h-full w-[1px] origin-top scale-y-0 transform bg-white transition-transform duration-300 group-hover/category:scale-y-100"
                      style={{
                        transformOrigin: "top",
                      }}
                    />
                  </span>
                )}
              </div>
            </div>
          )}
          {/* Right gradient overlay for share button - more subtle blend */}
          <div className="absolute right-0 top-0 h-32 w-32 bg-gradient-to-bl from-transparent to-transparent pointer-events-none group-hover:from-black/30 group-hover:via-black/0 group-hover:to-transparent transition-all duration-500" />
          <ShareModal href={href} imageUrl={imageUrl} title={title} />
        </div>
      </div>

      {/* Content container */}
      <div className="grid grid-cols-1 gap-2 sm:flex sm:gap-5 xl:grid-cols-[1fr_4fr]">
        {/* Date Badge */}
        <div className="ml-1 flex-shrink-0">
          <DateBadge date={day} month={month} />
        </div>

        {/* Title */}
        <div className="flex-grow">
          <span
            className={`break-words font-medium text-2xl ${cormorant.className} font-semibold inline leading-tight relative text-heading`}
          >
            <span
              className="bg-gradient-to-r from-black to-black bg-[length:0%_2px] bg-no-repeat bg-left-bottom transition-all duration-500 ease-out group-hover:bg-[length:100%_2px] box-decoration-clone"
              style={{
                WebkitBoxDecorationBreak: "clone",
                boxDecorationBreak: "clone",
                paddingBottom: "2px",
              }}
            >
              {title}
            </span>
          </span>
        </div>
      </div>
    </div>
  );
};

// Grid component with wider cards
interface BlogPostsProps {
  limit?: number;
  showViewAll?: boolean;
}

const BlogPosts: React.FC<BlogPostsProps> = ({ limit, showViewAll = true }) => {
  const [blogs, setBlogs] = useState<Omit<TBlog, "content">[]>([]);
  const fetchBlogs = async () => {
    try {
      const { data } = await axiosInstance.get(
        `/public/blogs?limit=${limit || 9}`
      );
      setBlogs(data.data);
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    fetchBlogs();
  }, []);

  const displayedBlogs = blogs.slice(0, limit || 9);

  return (
    <div className="box2 mx-auto py-8">
      <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-x-8 xl:grid-cols-3">
        {displayedBlogs.map((post) => (
          <BlogPostCard
            category={
              post.categories && post.categories.length > 1
                ? post.categories.map((cat: { title: string }) => cat.title)
                : post.categories && post.categories.length > 0
                  ? post.categories[0].title
                  : "Blog"
            }
            date={post.createdAt}
            href={`/blogs/${post.slug}`}
            imageUrl={post.thumbnail}
            key={post.slug}
            subtitle={post.subtitle}
            title={post.title}
          />
        ))}
      </div>

      {blogs.length > (limit || 9) && showViewAll && (
        <div className="mt-20 flex justify-center">
          <Link
            className="group inline-flex items-center hover:scale-105 transition-all duration-300"
            href="/blogs"
            aria-label="View more blog posts"
          >
            <span className="flex items-center font-medium text-black uppercase tracking-wide transition-colors duration-300 group-hover:text-[#D6986A]">
              More...
              <CustomArrow
                className="ml-2 transition-transform duration-300 group-hover:translate-x-1"
                direction="left"
                size="xlarge"
              />
            </span>
          </Link>{" "}
        </div>
      )}
    </div>
  );
};

export default BlogPosts;
