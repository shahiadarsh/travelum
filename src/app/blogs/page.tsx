"use client";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import type React from "react";
import { Suspense, useEffect, useMemo, useState } from "react";
import { images } from "@/assets/images";
import { BlogPostCard } from "@/components/blog/BlogPosts";
import Header from "@/components/shared/Header";
import axiosInstance from "@/config/axios";
import { cormorant } from "../fonts";

function BlogsPage() {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("category");

  const [blogs, setBlogs] = useState<TBlog[]>([]);
  const [loading, setLoading] = useState(true);
  // Filter and sort states
  const [selectedCategory, setSelectedCategory] = useState<string>(
    categoryParam || "all"
  );
  const [sortOrder, setSortOrder] = useState<"newest" | "oldest">("newest");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [openDropdown, setOpenDropdown] = useState<
    "category" | "sort" | "mobile" | null
  >(null);
  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const [blogsPerPage] = useState(9);

  // Restore pagination state from localStorage when returning from blog details
  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedPage = localStorage.getItem("blogListingPage");
      if (savedPage) {
        setCurrentPage(parseInt(savedPage, 10));
        // Update URL to reflect the saved page
        const url = new URL(window.location.href);
        url.searchParams.set("page", savedPage);
        window.history.replaceState({}, "", url);
        // Clear the saved page after restoring
        localStorage.removeItem("blogListingPage");
      }
    }
  }, []);

  // Update selected category and page when URL parameters change
  useEffect(() => {
    if (categoryParam) {
      setSelectedCategory(categoryParam);
    }

    // Check for page parameter in URL
    const pageParam = searchParams.get("page");
    if (pageParam) {
      const pageNumber = parseInt(pageParam, 10);
      if (!isNaN(pageNumber) && pageNumber > 0) {
        setCurrentPage(pageNumber);
      }
    }
  }, [categoryParam, searchParams]);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const response = await axiosInstance.get("/public/blogs");
        if (response.data.success) {
          setBlogs(response.data.data);
        }
      } catch (error) {
        console.error("Error fetching blogs:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchBlogs();
  }, []);

  // Get unique categories from blogs
  const categories = useMemo(() => {
    const allCategories = blogs.flatMap((blog) =>
      blog.categories && blog.categories.length > 0
        ? blog.categories.map((category: { title: any }) => category.title)
        : []
    );
    return [...new Set(allCategories)];
  }, [blogs]);

  // Filter and sort blogs
  const filteredAndSortedBlogs = useMemo(() => {
    let filtered = [...blogs]; // Create a copy to avoid mutating original
    // Filter by category
    if (selectedCategory !== "all") {
      filtered = filtered.filter((blog) =>
        blog.categories?.some(
          (category: { title: string }) => category.title === selectedCategory
        )
      );
    }
    // Filter by search query
    if (searchQuery.trim()) {
      filtered = filtered.filter((blog) =>
        blog.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    // Sort by date
    filtered.sort((a, b) => {
      const dateA = new Date(a.createdAt || a.publishedAt || 0);
      const dateB = new Date(b.createdAt || b.publishedAt || 0);
      if (sortOrder === "newest") {
        return dateB.getTime() - dateA.getTime();
      } else {
        return dateA.getTime() - dateB.getTime();
      }
    });
    return filtered;
  }, [blogs, selectedCategory, sortOrder, searchQuery]);

  // Paginate blogs
  const paginatedBlogs = useMemo(() => {
    const startIndex = (currentPage - 1) * blogsPerPage;
    const endIndex = startIndex + blogsPerPage;
    return filteredAndSortedBlogs.slice(startIndex, endIndex);
  }, [filteredAndSortedBlogs, currentPage, blogsPerPage]);

  // Calculate total pages
  const totalPages = Math.ceil(filteredAndSortedBlogs.length / blogsPerPage);

  // Reset to first page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, sortOrder, searchQuery]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        openDropdown &&
        !(event.target as Element).closest(".dropdown-container")
      ) {
        setOpenDropdown(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [openDropdown]);

  // Pagination handlers
  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    // Update URL with the page number
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.set("page", page.toString());
      window.history.replaceState({}, "", url);
    }
    // Scroll to top of blogs section
    window.scrollTo({ top: 400, behavior: "smooth" });
  };

  const handlePreviousPage = () => {
    if (currentPage > 1) {
      handlePageChange(currentPage - 1);
    }
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      handlePageChange(currentPage + 1);
    }
  };

  // Generate page numbers for pagination
  const getPageNumbers = () => {
    const pages = [];
    const maxVisiblePages = 5;
    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (currentPage <= 3) {
        pages.push(1, 2, 3, 4, "...", totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(
          1,
          "...",
          totalPages - 3,
          totalPages - 2,
          totalPages - 1,
          totalPages
        );
      } else {
        pages.push(
          1,
          "...",
          currentPage - 1,
          currentPage,
          currentPage + 1,
          "...",
          totalPages
        );
      }
    }
    return pages;
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <>
      <style jsx>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>
      {/* Hero Section */}
      <section className="relative w-full h-[22rem] md:h-[30rem] lg:h-[28rem] overflow-hidden bg-[#f0eee9]">
        <div className="relative w-full h-full">
          <Image
            alt="Blog cover"
            className="object-cover"
            fill
            priority
            src={images.magazineGallery}
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
            <h1
              className={`tracking-wide text-6xl md:text-[80px] ${cormorant.className}`}
            >
              Our Blogs
            </h1>
            <p className="text-lg mt-4 font-light tracking-wider">
              Discover Latest Travel Stories
            </p>
          </div>
        </div>
      </section>

      {/* Fixed header */}
      <div>
        <Header isStatic={true} />
      </div>

      <div className="py-16 w-full">
        <div className="box2 mx-auto px-4">
          {blogs.length > 0 ? (
            <>
              {/* Filters and Sorting */}
              <div className="mb-8">
                <div className="flex justify-between items-center flex-col md:flex-row">
                  {/* Search and Filter Controls */}
                  <div className="flex items-center gap-3 flex-col md:flex-row w-full md:w-auto">
                    {/* Search Input */}
                    <div className="relative">
                      <input
                        className="pl-10 pr-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#D6986A]/20 focus:border-[#D6986A] text-sm"
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search blogs..."
                        type="text"
                        value={searchQuery}
                      />
                      <svg
                        className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                        />
                      </svg>
                    </div>
                    <div className="flex items-center gap-2">
                      {/* Category Filter */}
                      <div className="relative dropdown-container">
                        <button
                          className="p-2 rounded bg-[#D6986A]/10 text-[#D6986A] flex items-center gap-2"
                          onClick={() =>
                            setOpenDropdown(
                              openDropdown === "category" ? null : "category"
                            )
                          }
                        >
                          <svg
                            className="w-5 h-5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                            ></path>
                          </svg>
                          <span className="text-sm font-medium">
                            {selectedCategory === "all"
                              ? "Filter"
                              : selectedCategory}
                          </span>
                        </button>

                        {openDropdown === "category" && (
                          <div className="absolute top-full right-0 mt-2 w-48 bg-white shadow-lg rounded border border-gray-200 z-30 overflow-hidden dropdown-container">
                            <div className="p-4 space-y-4">
                              <div>
                                <span className="text-sm font-medium text-gray-700 block mb-2">
                                  Filter by Category
                                </span>
                                <div
                                  className="space-y-2 max-h-40 overflow-y-auto hide-scrollbar"
                                  style={{
                                    scrollbarWidth: "none",
                                    msOverflowStyle: "none",
                                  }}
                                >
                                  <div
                                    className={`px-3 py-2 rounded hover:bg-gray-100 cursor-pointer ${
                                      selectedCategory === "all"
                                        ? "bg-[#D6986A]/10 text-[#D6986A]"
                                        : ""
                                    }`}
                                    onClick={() => {
                                      setSelectedCategory("all");
                                      setOpenDropdown(null);
                                    }}
                                  >
                                    All Categories
                                  </div>
                                  {categories.map((category) => (
                                    <div
                                      className={`px-3 py-2 rounded hover:bg-gray-100 cursor-pointer ${
                                        selectedCategory === category
                                          ? "bg-[#D6986A]/10 text-[#D6986A]"
                                          : ""
                                      }`}
                                      key={category}
                                      onClick={() => {
                                        setSelectedCategory(category);
                                        setOpenDropdown(null);
                                      }}
                                    >
                                      {category}
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Sort Dropdown */}
                      <div className="relative">
                        <button
                          className="p-2 rounded bg-[#D6986A]/10 text-[#D6986A] flex items-center gap-2 dropdown-container"
                          onClick={() =>
                            setOpenDropdown(
                              openDropdown === "sort" ? null : "sort"
                            )
                          }
                        >
                          <svg
                            className="w-5 h-5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                            ></path>
                          </svg>
                          <span className="text-sm font-medium">
                            {sortOrder === "newest" ? "Newest" : "Oldest"}
                          </span>
                        </button>

                        {openDropdown === "sort" && (
                          <div className="absolute top-full right-0 mt-2 w-48 bg-white shadow-lg rounded border border-gray-200 z-30 dropdown-container">
                            <div className="p-4 space-y-4">
                              <div>
                                <span className="text-sm font-medium text-gray-700 block mb-2">
                                  Sort by
                                </span>
                                <div className="space-y-2">
                                  <div
                                    className={`px-3 py-2 rounded hover:bg-gray-100 cursor-pointer ${
                                      sortOrder === "newest"
                                        ? "bg-[#D6986A]/10 text-[#D6986A]"
                                        : ""
                                    }`}
                                    onClick={() => {
                                      setSortOrder("newest");
                                      setOpenDropdown(null);
                                    }}
                                  >
                                    Newest First
                                  </div>
                                  <div
                                    className={`px-3 py-2 rounded hover:bg-gray-100 cursor-pointer ${
                                      sortOrder === "oldest"
                                        ? "bg-[#D6986A]/10 text-[#D6986A]"
                                        : ""
                                    }`}
                                    onClick={() => {
                                      setSortOrder("oldest");
                                      setOpenDropdown(null);
                                    }}
                                  >
                                    Oldest First
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="text-sm text-gray-500 hidden md:block">
                    Showing {filteredAndSortedBlogs.length} blog
                    {filteredAndSortedBlogs.length !== 1 ? "s" : ""}
                  </div>
                </div>
              </div>
              {/* Blog Posts */}
              {paginatedBlogs.length > 0 ? (
                <div className="mx-auto py-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-12 md:gap-x-8">
                    {paginatedBlogs.map((post) => (
                      <BlogPostCard
                        category={
                          post.categories && post.categories.length > 1
                            ? post.categories.map(
                                (cat: { title: string }) => cat.title
                              )
                            : post.categories && post.categories.length > 0
                              ? post.categories[0].title
                              : "Uncategorized"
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
                </div>
              ) : (
                <div className="text-center py-16">
                  <h3 className="text-2xl font-semibold text-gray-800 mb-4">
                    No Blogs Found
                  </h3>
                  <p className="text-gray-500 max-w-md mx-auto">
                    No blogs match your current filters. Try adjusting your
                    search criteria.
                  </p>
                </div>
              )}
              {/* Pagination */}
              {totalPages > 1 && (
                <div className="mt-12 flex justify-center">
                  <nav className="flex items-center gap-3">
                    {/* Previous Button */}
                    <button
                      className={`flex items-center gap-1 px-4 py-2 text-sm font-medium transition-colors ${
                        currentPage === 1
                          ? "text-gray-400 cursor-not-allowed"
                          : "text-[#D6986A] hover:text-[#b37a50]"
                      }`}
                      disabled={currentPage === 1}
                      onClick={handlePreviousPage}
                    >
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          d="M15 19l-7-7 7-7"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                        />
                      </svg>
                      Prev
                    </button>

                    {/* Page Numbers */}
                    <div className="flex items-center gap-2">
                      {getPageNumbers().map((page, index) => (
                        <span key={index}>
                          {page === "..." ? (
                            <span className="px-2 text-gray-500">...</span>
                          ) : (
                            <button
                              className={`w-8 h-8 flex items-center justify-center rounded-full text-sm font-medium transition-colors ${
                                currentPage === page
                                  ? "bg-[#D6986A] text-white"
                                  : "text-gray-700 hover:bg-[#D6986A]/10"
                              }`}
                              onClick={() => handlePageChange(page as number)}
                            >
                              {page}
                            </button>
                          )}
                        </span>
                      ))}
                    </div>

                    {/* Next Button */}
                    <button
                      className={`flex items-center gap-1 px-4 py-2 text-sm font-medium transition-colors ${
                        currentPage === totalPages
                          ? "text-gray-400 cursor-not-allowed"
                          : "text-[#D6986A] hover:text-[#b37a50]"
                      }`}
                      disabled={currentPage === totalPages}
                      onClick={handleNextPage}
                    >
                      Next
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          d="M9 5l7 7-7 7"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                        />
                      </svg>
                    </button>
                  </nav>
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-16">
              <h3 className="text-2xl font-semibold text-gray-800 mb-4">
                No Blogs Yet
              </h3>
              <p className="text-gray-500 max-w-md mx-auto">
                We're working on bringing you amazing travel stories. Check back
                soon for the latest blogs!
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default function page(props: any): React.JSX.Element {
  return (
    <Suspense fallback={null}>
      <BlogsPage {...props} />
    </Suspense>
  );
}
