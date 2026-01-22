"use client";

import type React from "react";
import { useEffect, useState } from "react";
import axiosInstance from "@/config/axios";
import { BlogPostCard } from "./BlogPosts";

const HighlightedBlogPosts: React.FC = () => {
  const [highlightedBlogs, setHighlightedBlogs] = useState<TBlog[]>([]);

  useEffect(() => {
    axiosInstance
      .get("/public/blogs")
      .then(({ data }) => {
        const highlighted = data.data.filter(
          (blog: TBlog & { isHighlighted?: boolean }) =>
            blog.isHighlighted === true
        );
        setHighlightedBlogs(highlighted);
      })
      .catch(console.error);
  }, []);

  if (highlightedBlogs.length === 0) return null;

  return (
    <div className="box2 mx-auto py-8">
      <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-x-8 xl:grid-cols-3">
        {highlightedBlogs.map((blog) => (
          <BlogPostCard
            category={
              blog.categories && blog.categories.length > 1
                ? blog.categories.map((cat: { title: string }) => cat.title)
                : blog.categories && blog.categories.length > 0
                  ? blog.categories[0].title
                  : "Blog"
            }
            date={blog.createdAt}
            href={`/blogs/${blog.slug}`}
            imageUrl={blog.thumbnail}
            key={blog.slug}
            subtitle={blog.subtitle}
            title={blog.title}
          />
        ))}
      </div>
    </div>
  );
};

export default HighlightedBlogPosts;
