"use client";

import Image from "next/image";
import Link from "next/link";
import type React from "react";

const FeaturedMagazine: React.FC = () => {
  // Mock data for featured magazine
  const featuredMagazine = {
    id: "summer-2024",
    title: "Summer Escapes 2024",
    description:
      "Discover the most breathtaking summer destinations, from pristine beaches to mountain retreats. This issue features exclusive interviews with travel experts, stunning photography, and insider tips for making the most of your summer adventures.",
    coverImage: "/images/magazines/featured-magazine.jpg",
    date: "May 2024",
    price: 12.99,
    features: [
      "Exclusive beach destinations",
      "Mountain getaways",
      "City breaks",
      "Family-friendly resorts",
      "Adventure travel guides",
    ],
  };

  return (
    <section className="featured-magazine py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="inline-block text-xs uppercase tracking-widest font-medium mb-3 text-gray-500">
            Latest Issue
          </span>
          <h2 className="text-3xl md:text-4xl font-serif font-light mb-6">
            Featured Magazine
          </h2>
          <div className="w-16 h-px bg-primary mx-auto"></div>
        </div>

        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Magazine Cover */}
          <div className="lg:w-2/5">
            <div className="relative">
              {/* Decorative elements */}
              <div className="absolute -bottom-6 -left-6 w-24 h-24 rounded-full bg-primary opacity-10"></div>
              <div className="absolute -top-6 -right-6 w-16 h-16 rounded-full bg-primary opacity-10"></div>

              {/* Magazine Cover */}
              <div className="relative z-10">
                <div className="aspect-[3/4] relative shadow-xl">
                  <Image
                    src={featuredMagazine.coverImage}
                    alt={featuredMagazine.title}
                    fill
                    className="object-cover"
                    priority
                  />
                </div>

                {/* Price tag */}
                <div className="absolute -top-5 -right-5 w-20 h-20 rounded-full bg-primary flex items-center justify-center text-white font-serif">
                  <div className="text-center">
                    <span className="text-xs">only</span>
                    <div className="text-xl font-light">
                      ${featuredMagazine.price}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Magazine Info */}
          <div className="lg:w-3/5">
            <div className="text-sm uppercase tracking-widest font-medium text-gray-500 mb-3">
              {featuredMagazine.date}
            </div>
            <h3 className="text-3xl font-serif font-light mb-6">
              {featuredMagazine.title}
            </h3>
            <p className="text-gray-600 mb-8 leading-relaxed">
              {featuredMagazine.description}
            </p>

            <div className="mb-10">
              <h4 className="text-lg font-serif mb-4">What&apos;s Inside:</h4>
              <ul className="space-y-3">
                {featuredMagazine.features.map((feature, index) => (
                  <li key={index} className="flex items-start">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="text-primary mr-3 mt-1"
                    >
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-4">
              <Link
                href={`/magazines/${featuredMagazine.id}`}
                className="px-8 py-3 bg-primary text-white text-sm uppercase tracking-wider font-medium hover:bg-primary-dark transition-colors"
              >
                Read Now
              </Link>
              <Link
                href="/magazines"
                className="px-8 py-3 border border-gray-300 text-sm uppercase tracking-wider font-medium hover:border-primary hover:text-primary transition-colors"
              >
                View All Issues
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedMagazine;
