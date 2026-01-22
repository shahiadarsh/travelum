import { ChevronRight } from "lucide-react";
import Link from "next/link";
import React from "react";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadCrumbProps {
  items: BreadcrumbItem[];
}

export function BreadCrumb({ items }: BreadCrumbProps) {
  return (
    <nav className="flex items-center text-xs gap-y-2 flex-wrap md:text-sm text-gray-500 py-4">
      {items.map((item, index) => (
        <React.Fragment key={index}>
          {index > 0 && (
            <ChevronRight className="mx-1 md:mx-2 h-4 w-4 text-gray-400" />
          )}
          {item.href ? (
            <Link
              href={item.href}
              className="hover:text-[#D6986A] transition-colors duration-200"
            >
              {item.label}
            </Link>
          ) : (
            <span className="font-medium text-gray-800">{item.label}</span>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
}
