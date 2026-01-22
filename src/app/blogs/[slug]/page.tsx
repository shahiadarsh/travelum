import { UserCircle2 } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { cormorant } from "@/app/fonts";
import RelatedBlogs from "@/components/blog/RelatedBlogs";
import { BreadCrumb } from "@/components/ui/BreadCrumb";
import axiosInstance from "@/config/axios";
import "./blog.css";
import ShareButtons from "@/components/blog/ShareButtons";
import ScribbleTextStatic from "@/components/ui/ScribbleTextStatic";

async function getBlogPost(slug: string): Promise<TBlog | null> {
  try {
    const { data } = await axiosInstance.get(`/public/blogs/${slug}`);
    if (!data.success) {
      return null;
    }
    return data.success ? data.data : null;
  } catch (error) {
    console.error("Error fetching blog post:", error);
    return null;
  }
}

async function getCategoryBlogPosts(
  categories: string[],
  currentSlug: string
): Promise<TBlog[] | null> {
  try {
    const { data } = await axiosInstance.get(`/public/blogs/`);
    if (!data.success) {
      return null;
    }

    // Filter blogs by categories and exclude current post
    const filteredBlogs = data.data
      .filter(
        (blog: TBlog) =>
          blog.slug !== currentSlug &&
          blog.categories.some((cat: { title: string }) =>
            categories.includes(cat.title)
          )
      )
      .sort(
        (a: TBlog, b: TBlog) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      )
      .slice(0, 3);

    return filteredBlogs;
  } catch (error) {
    console.error("Error fetching category blog posts:", error);
    return null;
  }
}

export default async function BlogPost({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getBlogPost(slug);
  if (!post) {
    notFound();
  }

  return (
    <>
      <div className="box1">
        <div className="mx-auto px-2 pt-2">
          <BreadCrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Blogs", href: "/blogs" },
              { label: post.title },
            ]}
          />
        </div>
      </div>
      <div className="w-full mx-auto py-8 px-4 ">
        <div className=" px-3 lg:px-5">
          {/* Main Content - 60% */}
          <article className="rounded-class p-1 lg:w-[72vw] mx-auto mb-10">
            <div>
              <div className="relative w-full">
                <Image
                  alt={post.title}
                  className="object-cover w-full"
                  height={675}
                  priority
                  src={post.thumbnail}
                  width={1200}
                />
                {/* Gradient overlay for text readability */}
                <div className="absolute bottom-0 left-0 right-0  pointer-events-none" />
              </div>
            </div>{" "}
            <div className="flex w-full gap-5 items-start mt-10">
              <ScribbleTextStatic className="p-2 uppercase flex-shrink-0 min-w-fit">
                <p className={` font-medium whitespace-nowrap`}>
                  {new Date(post.createdAt).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                  })}
                </p>
              </ScribbleTextStatic>
              <div className="space-y-2">
                <div className="mt-2">
                  {post.categories
                    .map((category: { title: any }) => category.title)
                    .join(", ")}
                </div>
                <h1
                  className={`text-4xl lg:text-6xl 2xl:text-7xl font-semibold ${cormorant.className} flex-1 text-heading`}
                >
                  {post.title}
                </h1>
                <p className="text-gray-700 font-sans text-lg mb-8">
                  {post.subtitle}
                </p>
              </div>
            </div>
            <div className="font-sans text-[#7f7f7f] mt-8">
              {post.content &&
                (() => {
                  // Extracting first text character from HTML content using regex
                  const textContent = post.content
                    .replace(/<[^>]*>/g, "")
                    .trim();
                  const firstChar = textContent.charAt(0);
                  const remainingContent = post.content.replace(
                    new RegExp(`^(<[^>]*>)*${firstChar}`),
                    "$1"
                  );

                  return (
                    <div className="relative">
                      <span
                        className={`${cormorant.className} float-left text-[120px] md:text-[120px] text-[#D6986A] leading-[0.8] mr-4 mt-1`}
                        style={{
                          marginBottom: "-20px",
                        }}
                      >
                        {firstChar}
                      </span>
                      <div
                        className="blog-content prose prose-lg max-w-none"
                        dangerouslySetInnerHTML={{
                          __html: remainingContent,
                        }}
                      />
                    </div>
                  );
                })()}
            </div>
            <div className="flex flex-col justify-between mt-32">
              <div className="w-full flex flex-col md:flex-row justify-between">
                <div className="mb-2 ">
                  {post.categories
                    .map((category: { title: any }) => category.title)
                    .join(", ")}
                </div>
                <ShareButtons url={`/blogs/${slug}`} title={post.title} />
              </div>
              <div className="h-px w-full bg-gray-300 mb-12"></div>
              <div className="flex flex-col md:flex-row items-start gap-4 border-gray-200">
                {post.author.image ? (
                  <Image
                    alt={post.author.fullName}
                    className="w-24 h-24"
                    height={300}
                    src={post.author.image}
                    width={300}
                  />
                ) : (
                  <UserCircle2
                    className=" lg:size-24 text-[#7f7f7f]"
                    size={"3rem"}
                  />
                )}
                <div className="ml-2">
                  <p
                    className={`${cormorant.className} text-3xl font-semibold mb-3 text-heading`}
                  >
                    {post.author.fullName}
                  </p>
                  <p className="text-[#7f7f7f] tracking-wide">
                    {post.author.bio}
                  </p>
                  <p></p>
                </div>
              </div>
              <div className="h-px w-full bg-gray-300 mt-12"></div>
            </div>
          </article>
        </div>
        <Suspense>
          <CategoryBlogPosts post={post} slug={slug} />
        </Suspense>
      </div>
    </>
  );
}

async function CategoryBlogPosts({
  post,
  slug,
}: {
  post: TBlog;
  slug: string;
}) {
  const categories = post.categories.map((cat: { title: string }) => cat.title);
  const categoryPosts = await getCategoryBlogPosts(categories, slug);

  return (
    <div>
      <RelatedBlogs posts={categoryPosts || null} />
    </div>
  );
}

async function _BlogCategories() {
  async function getCategories() {
    try {
      const { data } = await axiosInstance.get("/public/categories");
      return data.success ? data.data : [];
    } catch (error) {
      console.error("Error fetching categories:", error);
      return [];
    }
  }

  const categories = await getCategories();

  return (
    <div className=" px-6 pt-28 pb-5 rounded-class">
      <h3 className={`text-4xl font-semibold ${cormorant.className} mb-4`}>
        Categories
      </h3>
      <ul className="space-y-3">
        {categories.map((category: { title: string }) => (
          <li key={category.title}>
            <Link
              className="text-gray-800 hover:text-secondary transition-colors duration-300 flex items-center group"
              href={`/category/${category.title}`}
            >
              <span className="text-sm font-medium relative">
                {category.title}
                <span className="absolute left-0 bottom-0 w-0 h-[1px] bg-secondary transition-all duration-300 group-hover:w-full"></span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPost(slug);

  if (!post) {
    return {
      title: "Blog Post Not Found",
      description: "The requested blog post could not be found.",
    };
  }

  return {
    title: `Travelum - ${post.title}`,
    description: post.subtitle,
  };
}
