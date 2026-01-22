"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { Check, Eye, EyeOff, Loader2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { cormorant } from "@/app/fonts";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { ENV } from "@/config/env.config";
import { useAuth } from "@/hooks/useAuth";
import { formatName } from "@/lib/utils";

// Schema for the signup form
const signupSchema = z
  .object({
    name: z
      .string()
      .min(1, "Name is required")
      .regex(/^[a-zA-Z\s]+$/, "Name should only contain letters and spaces"),
    email: z
      .string()
      .min(1, "Email is required")
      .email("Invalid email address"),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
      .regex(/[a-z]/, "Password must contain at least one lowercase letter")
      .regex(/\d/, "Password must contain at least one number")
      .regex(
        /[!@#$%^&*(),.?":{}|<>]/,
        "Password must contain at least one special character"
      ),
    confirmPassword: z.string().min(1, "Please confirm your password"),
    agreeToTerms: z.boolean().refine((val) => val === true, {
      message: "You must agree to the Terms and Conditions",
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

// Schema for the OTP form
const otpSchema = z.object({
  otp: z.string().min(6, "OTP must be 6 digits").max(6, "OTP must be 6 digits"),
});

type SignupFormData = z.infer<typeof signupSchema>;
type OtpFormData = z.infer<typeof otpSchema>;

export default function SignupPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showOtpForm, setShowOtpForm] = useState(false);
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [resendTimer, setResendTimer] = useState(0);
  const [canResend, setCanResend] = useState(true);
  const router = useRouter();
  const { user } = useAuth();

  const signupForm = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      agreeToTerms: false,
    },
  });

  const otpForm = useForm<OtpFormData>({
    resolver: zodResolver(otpSchema),
    defaultValues: {
      otp: "",
    },
  });

  const password = signupForm.watch("password");
  const confirmPassword = signupForm.watch("confirmPassword");

  const validatePassword = (pwd: string) => {
    return {
      length: pwd.length >= 8,
      uppercase: /[A-Z]/.test(pwd),
      lowercase: /[a-z]/.test(pwd),
      number: /\d/.test(pwd),
      special: /[!@#$%^&*(),.?":{}|<>]/.test(pwd),
    };
  };

  const passwordValidation = validatePassword(password || "");
  const isPasswordValid = Object.values(passwordValidation).every(Boolean);
  const passwordsMatch =
    password && confirmPassword && password === confirmPassword;

  // Timer effect for resend button
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (resendTimer > 0) {
      interval = setInterval(() => {
        setResendTimer((prev) => prev - 1);
      }, 1000);
    } else {
      setCanResend(true);
    }
    return () => clearInterval(interval);
  }, [resendTimer]);

  // Start timer when OTP is sent
  const startResendTimer = () => {
    setResendTimer(60);
    setCanResend(false);
  };

  // Redirect if already logged in
  useEffect(() => {
    if (user) {
      router.push("/");
    }
  }, [user, router]);

  const handleSendOtp = async (data: SignupFormData) => {
    setIsLoading(true);

    try {
      const response = await axios.post(`${ENV.BASE_URL}/user/send-otp`, {
        email: data.email,
        name: data.name,
      });

      if (response.data.success) {
        toast.success("OTP sent to your email");
        setShowOtpForm(true);
        startResendTimer();
        scrollTo(0, 0);
      } else {
        throw new Error(response.data.message || "Failed to send OTP");
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to send OTP");
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendOtp = async () => {
    if (!canResend) return;

    setIsLoading(true);
    const formData = signupForm.getValues();

    try {
      const response = await axios.post(`${ENV.BASE_URL}/user/send-otp`, {
        email: formData.email,
        name: formData.name,
      });

      if (response.data.success) {
        toast.success("OTP resent to your email");
        startResendTimer();
      } else {
        throw new Error(response.data.message || "Failed to resend OTP");
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to resend OTP");
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyOtp = async (data: OtpFormData) => {
    setIsLoading(true);
    const formData = signupForm.getValues();

    try {
      const response = await axios.post(`${ENV.BASE_URL}/user/verify-otp`, {
        name: formData.name.trim(),
        email: formData.email.trim(),
        password: formData.password,
        code: data.otp,
        verificationCode: data.otp,
      });

      const responseData = response.data;

      // Save tokens and user data to local storage
      localStorage.setItem("accessToken", responseData.accessToken);
      localStorage.setItem("refreshToken", responseData.refreshToken);
      localStorage.setItem("user", JSON.stringify(responseData.user));

      // Force a custom event to update auth state across components
      window.dispatchEvent(new Event("auth-state-changed"));

      // Show success toast
      toast.success("Account created successfully!");

      // Redirect to home page
      router.push("/");
    } catch (error: any) {
      otpForm.setError("otp", {
        type: "custom",
        message:
          error.response?.data?.message || "Invalid OTP. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleOtpChange = (index: number, value: string) => {
    // Only allow numbers
    if (value && !/^\d+$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Update form value
    otpForm.setValue("otp", newOtp.join(""));

    // Auto-focus next input
    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      if (nextInput) nextInput.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    // Handle backspace to go to previous input
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      const prevInput = document.getElementById(`otp-${index - 1}`);
      if (prevInput) prevInput.focus();
    }
  };

  useEffect(() => {
    if (showOtpForm) {
      document.getElementById(`otp-${0}`)?.focus();
    }
  }, [showOtpForm]);

  if (user) {
    return null; // Will redirect in useEffect
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="mx-auto max-w-md px-8 py-16">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1
            className={`${cormorant.className} mb-6 font-normal text-5xl text-black`}
          >
            {showOtpForm ? "Verify Your Email" : "Join Travelum"}
          </h1>
          <p className="text-gray-600 text-lg">
            {showOtpForm
              ? "Enter the 6-digit code sent to your email address"
              : ""}
          </p>
        </div>

        {showOtpForm ? (
          <Form {...otpForm}>
            <form
              className="space-y-8"
              onSubmit={otpForm.handleSubmit(handleVerifyOtp)}
            >
              <div className="text-center">
                <p className="mb-8 text-gray-600">
                  We've sent a verification code to{" "}
                  <span className="font-medium text-black">
                    {signupForm.getValues("email")}
                  </span>
                </p>

                <div className="flex justify-center gap-3">
                  {otp.map((digit, index) => (
                    <input
                      autoComplete="off"
                      className="h-14 w-12 border border-gray-200 text-center text-gray-900 text-xl transition-colors focus:border-black focus:outline-none"
                      id={`otp-${index}`}
                      inputMode="numeric"
                      key={index}
                      maxLength={1}
                      onChange={(e) => handleOtpChange(index, e.target.value)}
                      onKeyDown={(e) => handleKeyDown(index, e)}
                      pattern="\d*"
                      type="text"
                      value={digit}
                    />
                  ))}
                </div>

                <FormField
                  control={otpForm.control}
                  name="otp"
                  render={() => (
                    <FormItem className="mt-4">
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="flex items-center justify-between py-4">
                <button
                  className="text-gray-600 text-sm transition-colors hover:text-black"
                  onClick={() => {
                    setShowOtpForm(false);
                    otpForm.clearErrors("otp");
                    otpForm.reset();
                    setOtp(["", "", "", "", "", ""]);
                  }}
                  type="button"
                >
                  ← Back to form
                </button>
                <button
                  className={`text-sm transition-colors ${
                    canResend
                      ? "text-gray-600 hover:text-black"
                      : "text-gray-400 cursor-not-allowed"
                  }`}
                  disabled={!canResend || isLoading}
                  onClick={handleResendOtp}
                  type="button"
                >
                  {canResend ? "Resend code" : `Resend in ${resendTimer}s`}
                </button>
              </div>

              <Button
                className="w-full h-12 rounded bg-black text-white hover:bg-gray-900 disabled:cursor-not-allowed disabled:opacity-50"
                disabled={isLoading || otp.join("").length !== 6}
                type="submit"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Verifying...
                  </>
                ) : (
                  "Verify & Create Account"
                )}
              </Button>
            </form>
          </Form>
        ) : (
          <Form {...signupForm}>
            <form
              className="space-y-4"
              onSubmit={signupForm.handleSubmit(handleSendOtp)}
            >
              <div className="space-y-4">
                <FormField
                  control={signupForm.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="mb-3 block font-medium text-gray-700 text-sm">
                        Full Name
                      </FormLabel>
                      <FormControl>
                        <Input
                          className="w-full rounded border border-gray-200 px-4 py-4 text-gray-900 transition-colors focus:border-black focus:outline-none"
                          placeholder="Enter your full name"
                          {...field}
                          onChange={(e) => {
                            field.onChange(formatName(e.target.value));
                          }}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={signupForm.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="mb-3 block font-medium text-gray-700 text-sm">
                        Email Address
                      </FormLabel>
                      <FormControl>
                        <Input
                          className="w-full rounded border border-gray-200 px-4 py-4 text-gray-900 transition-colors focus:border-black focus:outline-none"
                          placeholder="Enter your email address"
                          type="email"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={signupForm.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="mb-3 block font-medium text-gray-700 text-sm">
                        Password
                      </FormLabel>
                      <FormControl>
                        <div className="relative">
                          <Input
                            className={`w-full rounded border px-4 py-4 pr-16 text-gray-900 transition-colors focus:outline-none ${
                              password && isPasswordValid
                                ? "border-green-500"
                                : "border-gray-200 focus:border-black"
                            }`}
                            placeholder="Create a password"
                            type={showPassword ? "text" : "password"}
                            {...field}
                          />
                          <div className="absolute inset-y-0 right-0 flex items-center space-x-2 pr-4">
                            {password && isPasswordValid && (
                              <Check className="h-5 w-5 text-green-500" />
                            )}
                            <button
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
                      </FormControl>
                      <FormMessage />

                      {password && (
                        <div className="mt-4 space-y-2">
                          <div
                            className={`flex items-center space-x-2 text-xs ${
                              passwordValidation.length
                                ? "text-green-600"
                                : "text-gray-500"
                            }`}
                          >
                            <Check
                              className={`h-3 w-3 ${
                                passwordValidation.length
                                  ? "opacity-100"
                                  : "opacity-30"
                              }`}
                            />
                            <span>At least 8 characters</span>
                          </div>
                          <div
                            className={`flex items-center space-x-2 text-xs ${
                              passwordValidation.uppercase
                                ? "text-green-600"
                                : "text-gray-500"
                            }`}
                          >
                            <Check
                              className={`h-3 w-3 ${
                                passwordValidation.uppercase
                                  ? "opacity-100"
                                  : "opacity-30"
                              }`}
                            />
                            <span>One uppercase letter</span>
                          </div>
                          <div
                            className={`flex items-center space-x-2 text-xs ${
                              passwordValidation.lowercase
                                ? "text-green-600"
                                : "text-gray-500"
                            }`}
                          >
                            <Check
                              className={`h-3 w-3 ${
                                passwordValidation.lowercase
                                  ? "opacity-100"
                                  : "opacity-30"
                              }`}
                            />
                            <span>One lowercase letter</span>
                          </div>
                          <div
                            className={`flex items-center space-x-2 text-xs ${
                              passwordValidation.number
                                ? "text-green-600"
                                : "text-gray-500"
                            }`}
                          >
                            <Check
                              className={`h-3 w-3 ${
                                passwordValidation.number
                                  ? "opacity-100"
                                  : "opacity-30"
                              }`}
                            />
                            <span>One number</span>
                          </div>
                          <div
                            className={`flex items-center space-x-2 text-xs ${
                              passwordValidation.special
                                ? "text-green-600"
                                : "text-gray-500"
                            }`}
                          >
                            <Check
                              className={`h-3 w-3 ${
                                passwordValidation.special
                                  ? "opacity-100"
                                  : "opacity-30"
                              }`}
                            />
                            <span>One special character</span>
                          </div>
                        </div>
                      )}
                    </FormItem>
                  )}
                />

                <FormField
                  control={signupForm.control}
                  name="confirmPassword"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="mb-3 block font-medium text-gray-700 text-sm">
                        Confirm Password
                      </FormLabel>
                      <FormControl>
                        <div className="relative">
                          <Input
                            className={`w-full rounded border px-4 py-4 pr-16 text-gray-900 transition-colors focus:outline-none ${
                              confirmPassword && passwordsMatch
                                ? "border-green-500"
                                : confirmPassword && !passwordsMatch
                                  ? "border-red-500"
                                  : "border-gray-200 focus:border-black"
                            }`}
                            placeholder="Confirm your password"
                            type={showConfirmPassword ? "text" : "password"}
                            {...field}
                          />
                          <div className="absolute inset-y-0 right-0 flex items-center space-x-2 pr-4">
                            {confirmPassword && passwordsMatch && (
                              <Check className="h-5 w-5 text-green-500" />
                            )}
                            <button
                              onClick={() =>
                                setShowConfirmPassword(!showConfirmPassword)
                              }
                              tabIndex={-1}
                              type="button"
                            >
                              {showConfirmPassword ? (
                                <EyeOff className="h-5 w-5 text-gray-400" />
                              ) : (
                                <Eye className="h-5 w-5 text-gray-400" />
                              )}
                            </button>
                          </div>
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={signupForm.control}
                name="agreeToTerms"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-start space-x-3 space-y-0 py-4">
                    <FormControl>
                      <Checkbox
                        checked={field.value}
                        onCheckedChange={field.onChange}
                        className="mt-1"
                      />
                    </FormControl>
                    <div className="space-y-1 leading-none">
                      <FormLabel className="text-gray-700 text-sm leading-relaxed">
                        I agree to the{" "}
                        <Link
                          className="font-medium text-black hover:underline"
                          href="/terms"
                        >
                          Terms and Conditions
                        </Link>{" "}
                        and{" "}
                        <Link
                          className="font-medium text-black hover:underline"
                          href="/privacy"
                        >
                          Privacy Policy
                        </Link>
                      </FormLabel>
                      <FormMessage />
                    </div>
                  </FormItem>
                )}
              />

              <Button
                className="w-full h-12 rounded bg-black text-white hover:bg-gray-900 disabled:cursor-not-allowed disabled:opacity-50"
                disabled={isLoading}
                type="submit"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Creating Account...
                  </>
                ) : (
                  "Create Account"
                )}
              </Button>
            </form>
          </Form>
        )}

        {/* Footer */}
        {!showOtpForm && (
          <div className="border-gray-100 border-t pt-8 text-center">
            <p className="text-gray-600">
              Already have an account?{" "}
              <Link
                className="font-medium text-black hover:underline"
                href="/auth/login"
              >
                Sign In
              </Link>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
