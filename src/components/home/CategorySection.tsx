"use client";

import Image from "next/image";
import Link from "next/link";
import type React from "react";
import { useEffect, useState } from "react";
import { openSans } from "@/app/fonts";
import axiosInstance from "@/config/axios";

const CategorySection: React.FC = () => {
  const [categories, setCategories] = useState<Omit<TCategory, "content">[]>(
    []
  );
  const fetchCategories = async () => {
    try {
      const { data } = await axiosInstance.get("/public/categories");
      setCategories(data.data);
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    fetchCategories();
  }, []);

  return (
    <div className={` mx-auto box2 pt-24  ${openSans.variable}`}>
      <div className="flex flex-col md:grid-cols-3 lg:flex-row lg:flex lg:overflow-x-auto md:grid justify-center items-center gap-8 md:gap-x-3 lg:gap-x-8 pt-6">
        {categories.map((category) => (
          <Link
            key={category.title}
            href={`/blogs?category=${encodeURIComponent(category.title)}`}
            className="group flex flex-col justify-between h-full"
          >
            <div className="relative overflow-hidden w-[310px] sm:w-[350px] h-[200px] sm:h-[270px] md:w-[180px] md:h-[130px] lg:w-[130px] lg:h-[90px] 2xl:h-[120px] 2xl:w-[159px] mb-2">
              <div className="relative h-full">
                <Image
                  src={category.image || "/placeholder.svg"}
                  alt={category.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 800px"
                  className="object-cover"
                />
                {/* Overlay effect */}
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition-all duration-500" />
              </div>
            </div>
            <h3
              title={category.title}
              className="text-base w-[16ch] text-left mt-2 uppercase relative inline-flex items-center text-heading"
            >
              <span className="relative truncate">
                {category.title}
                <span className="absolute left-0 bottom-0 w-0 h-[1.5px] bg-black transition-all duration-300 group-hover:w-full"></span>
              </span>
            </h3>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default CategorySection;
