"use client";

import { usePathname } from "next/navigation";
import Header from "./shared/Header";

export default function ConditionalHeader() {
  const pathname = usePathname();
  const isMagazinePage = pathname === "/magazine";
  const isBlogsPage = pathname === "/blogs";
  const isBlogDetailPage = pathname.startsWith("/blogs/");

  if (isMagazinePage || isBlogsPage) {
    return null;
  }

  // Use static header for blog detail pages to prevent sticky behavior
  if (isBlogDetailPage) {
    return <Header isStatic={true} />;
  }

  return <Header />;
}
