"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  // Redirect if already logged in, except for reset password page
  useEffect(() => {
    if (user && !pathname.includes("/reset-password")) {
      router.push("/");
    }
  }, [user, router, pathname]);

  return <>{children}</>;
}
