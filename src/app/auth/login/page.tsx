"use client";

import axios from "axios";
import { Eye, EyeOff } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { cormorant } from "@/app/fonts";
import { ENV } from "@/config/env.config";
import { useAuth } from "@/hooks/useAuth";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const router = useRouter();
  const { user } = useAuth();

  // Redirect if already logged in (but not during login process)
  useEffect(() => {
    if (user && !isLoggingIn) {
      // Don't redirect immediately, let handleSubmit handle it
      return;
    }
  }, [user, router, isLoggingIn]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setIsLoggingIn(true);

    try {
      const response = await axios.post(`${ENV.BASE_URL}/user/login`, {
        email,
        password,
      });

      const data = response.data;

      localStorage.setItem("accessToken", data.accessToken);
      localStorage.setItem("user", JSON.stringify(data.user));

      window.dispatchEvent(new Event("auth-state-changed"));

      toast.success("Login successful!");

      // Small delay to ensure auth state is set
      setTimeout(() => {
        const redirectUrl = localStorage.getItem("redirectUrl");
        if (redirectUrl) {
          localStorage.removeItem("redirectUrl");
          router.push(redirectUrl);
        } else {
          router.push("/");
        }
      }, 100);
    } catch (error) {
      // Show error toast
      console.error("Login error:", error);
      toast.error("Invalid email or password. Please try again.");
    } finally {
      setIsLoading(false);
      setIsLoggingIn(false);
    }
  };

  if (user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="mx-auto max-w-md px-8 py-24">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1
            className={`${cormorant.className} mb-6 font-normal text-5xl text-black`}
          >
            Welcome Back
          </h1>
          {/* <p className="text-gray-600 text-lg">
            Sign in to access your library and continue your journey
          </p> */}
        </div>

        {/* Form */}
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="space-y-4">
            <div>
              <label
                className="mb-3 block font-medium text-gray-700 text-sm"
                htmlFor="email-address"
              >
                Email Address
              </label>
              <input
                autoComplete="email"
                className="w-full rounded border border-gray-200 px-4 py-4 text-gray-900 transition-colors focus:border-black focus:outline-none"
                id="email-address"
                name="email"
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                type="email"
                value={email}
              />
            </div>

            <div>
              <label
                className="mb-3 block font-medium text-gray-700 text-sm"
                htmlFor="password"
              >
                Password
              </label>
              <div className="relative">
                <input
                  autoComplete="current-password"
                  className="w-full rounded border border-gray-200 px-4 py-4 pr-12 text-gray-900 transition-colors focus:border-black focus:outline-none"
                  id="password"
                  name="password"
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                  type={showPassword ? "text" : "password"}
                  value={password}
                />
                <button
                  className="absolute inset-y-0 right-0 flex items-center pr-4"
                  onClick={() => setShowPassword(!showPassword)}
                  tabIndex={-1}
                  type="button"
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5 text-gray-400" />
                  ) : (
                    <Eye className="h-5 w-5 text-gray-400" />
                  )}
                </button>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between">
            {/* <div className="flex items-center">
              <input
                id="remember-me"
                name="remember-me"
                type="checkbox"
                className="h-4 w-4 text-black focus:ring-black border-gray-300"
              />
              <label htmlFor="remember-me" className="ml-3 text-sm text-gray-700">
                Remember me
              </label>
            </div> */}

            <Link
              className="text-gray-600 text-sm transition-colors hover:text-black hover:underline"
              href="/auth/reset-password"
            >
              Forgot password?
            </Link>
          </div>

          <button
            className="w-full rounded bg-black px-6 py-4 text-white transition-colors hover:bg-gray-900 disabled:cursor-not-allowed disabled:opacity-50"
            disabled={isLoading}
            type="submit"
          >
            {isLoading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        {/* Footer */}
        <div className="border-gray-100 border-t pt-8 text-center">
          <p className="text-gray-600">
            Don't have an account?{" "}
            <Link
              className="font-medium text-black hover:underline"
              href="/auth/signup"
            >
              Create Account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
