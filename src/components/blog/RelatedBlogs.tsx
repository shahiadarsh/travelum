"use client";

import { useRef } from "react";
import { cormorant } from "@/app/fonts";
import { BlogPostCard } from "@/components/blog/BlogPosts";

export default function RelatedBlogs({ posts }: { posts: TBlog[] | null }) {
  const _scrollContainerRef = useRef<HTMLDivElement>(null);

  // Scroll function removed as we're using native scrolling

  return (
    <section className="w-full max-w-7xl mx-auto px-4 py-12">
      <h2
        className={`font-semibold ${cormorant.className} text-4xl text-center mb-8 text-heading`}
      >
        Related Blogs
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {posts?.map((post) => (
          <div key={post.slug} className="w-full">
            <BlogPostCard
              category={
                post.categories.length > 1
                  ? post.categories.map((cat: { title: string }) => cat.title)
                  : post.categories[0]?.title || "Blog"
              }
              date={post.createdAt}
              href={`/blogs/${post.slug}`}
              imageUrl={post.thumbnail}
              scale={1}
              subtitle={post.subtitle}
              title={post.title}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
