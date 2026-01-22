import type { Metadata } from "next";
import BlogPosts from "@/components/blog/BlogPosts";
import FeaturedBlogPosts from "@/components/blog/FeaturedBlogPosts";
import HighlightedBlogPosts from "@/components/blog/HighlightedBlogPosts";
import CategorySection from "@/components/home/CategorySection";
import HeroSection from "@/components/home/HeroSection";
import Marquee from "@/components/home/Marquee";
import SubscriptionBanner from "@/components/home/SubscriptionBanner";
import InstagramGallery from "@/components/shared/InstagramGallery";
import { ENV } from "@/config/env.config";

export const metadata: Metadata = {
  title: "Travelum - Travel Magazine & Blog",
  description:
    "Discover the world through our curated travel magazines and blogs",
};

async function getPinnedBlogs() {
  try {
    // Add timestamp as cache-busting parameter
    const timestamp = Date.now();
    const response = await fetch(
      `${ENV.BASE_URL}/public/blogs?isPinned=true&_t=${timestamp}`,
      {
        cache: "no-store", // Disable caching
        next: { revalidate: 0 }, // Force revalidation on each request
      }
    );
    if (!response.ok) return [];
    const data = await response.json();
    const pinnedBlogs = data.success ? data.data : [];
    return pinnedBlogs;
  } catch (error) {
    console.error("Error fetching pinned blogs:", error);
    return [];
  }
}

export default async function Home() {
  const pinnedBlogs = await getPinnedBlogs();

  return (
    <main className={`min-h-screen bg-white`}>
      {/* Hero Section */}
      <HeroSection pinnedBlogs={pinnedBlogs} />

      {/* Category Grid in single horizontal row */}
      <CategorySection />

      {/* Featured Articles in 2-column grid */}
      <FeaturedBlogPosts />

      {/* Highlighted Articles in 2-column grid */}
      <HighlightedBlogPosts />

      {/* Trending posts marquee - positioned to overlap subscription */}
      <div className="relative z-10 -mb-9 lg:-mb-12">
        <Marquee speed={80} />
      </div>

      <SubscriptionBanner />

      {/* Blog Post Grid total 9 blogs */}
      <BlogPosts />

      {/* Instagram Gallery */}
      <InstagramGallery username="travelum" />
    </main>
  );
}
