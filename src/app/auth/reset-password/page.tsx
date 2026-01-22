"use client";

import axios from "axios";
import { Check, Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { cormorant } from "@/app/fonts";
import { ENV } from "@/config/env.config";

export default function ResetPasswordPage() {
  const [step, setStep] = useState<"email" | "otp" | "password">("email");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [resendDisabled, setResendDisabled] = useState(false);
  const [countdown, setCountdown] = useState(60);

  const validatePassword = (pwd: string) => {
    return {
      length: pwd.length >= 8,
      uppercase: /[A-Z]/.test(pwd),
      lowercase: /[a-z]/.test(pwd),
      number: /\d/.test(pwd),
      special: /[!@#$%^&*(),.?":{}|<>]/.test(pwd),
    };
  };

  const passwordValidation = validatePassword(password);
  const isPasswordValid = Object.values(passwordValidation).every(Boolean);
  const passwordsMatch =
    password && confirmPassword && password === confirmPassword;

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await axios.post(`${ENV.BASE_URL}/user/send-password-reset-otp`, {
        email,
      });
      toast.success("OTP sent to your email!");
      setStep("otp");
      setResendDisabled(true);
      setCountdown(60);

      const timer = setInterval(() => {
        setCountdown((prevCount) => {
          if (prevCount <= 1) {
            clearInterval(timer);
            setResendDisabled(false);
            return 0;
          }
          return prevCount - 1;
        });
      }, 1000);
    } catch (error: any) {
      console.error("Error sending OTP:", error);

      // Check if the error is related to invalid email format
      if (
        error.response?.data?.message?.toLowerCase().includes("email") ||
        !email.includes("@") ||
        !email.includes(".")
      ) {
        toast.error("Invalid email format, please check");
      } else {
        toast.error("Failed to send OTP. Please try again.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    const otpValue = otp.join("");

    if (otpValue.length !== 6) {
      toast.error("Please enter a valid 6-digit OTP");
      setIsLoading(false);
      return;
    }

    try {
      console.log("Verifying OTP with:", { email, code: otpValue });
      const response = await axios.post(
        `${ENV.BASE_URL}/user/verify-password-reset-otp`,
        {
          email,
          code: otpValue,
        }
      );
      console.log("OTP verification response:", response.data);
      toast.success("OTP verified successfully!");
      setStep("password");
    } catch (error: any) {
      console.error("OTP verification error:", error.response?.data);
      toast.error(
        error.response?.data?.message || "Invalid OTP. Please try again."
      );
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

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      toast.error("Passwords do not match!");
      return;
    }

    setIsLoading(true);

    try {
      console.log("Resetting password with:", {
        email,
        code: otp.join(""),
        newPassword: password,
      });
      const response = await axios.post(`${ENV.BASE_URL}/user/reset-password`, {
        email,
        code: otp.join(""),
        newPassword: password,
      });
      console.log("Password reset response:", response.data);
      toast.success("Password reset successfully!");
      window.location.href = "/auth/login";
    } catch (error: any) {
      console.error("Password reset error:", error.response?.data);
      toast.error(
        error.response?.data?.message ||
          "Failed to reset password. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="mx-auto max-w-md px-8 py-24">
        {/* Header */}
        <div className="mb-16 text-center">
          <h1
            className={`${cormorant.className} mb-6 font-normal text-5xl text-black`}
          >
            Reset Password
          </h1>
          <p className="text-gray-600 text-lg">
            {step === "email" &&
              "Enter your email address to receive a verification code"}
            {step === "otp" &&
              "Enter the 6-digit code sent to your email address"}
            {step === "password" &&
              "Create a new secure password for your account"}
          </p>
        </div>

        {step === "email" && (
          <form className="space-y-8" onSubmit={handleSendOtp}>
            <div>
              <label
                className="mb-3 block font-medium text-gray-700 text-sm"
                htmlFor="email"
              >
                Email Address
              </label>
              <input
                className="w-full rounded border border-gray-200 px-4 py-4 text-gray-900 transition-colors focus:border-black focus:outline-none"
                id="email"
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                required
                type="email"
                value={email}
              />
            </div>

            <button
              className="w-full rounded bg-black px-6 py-4 text-white transition-colors hover:bg-gray-900 disabled:cursor-not-allowed disabled:opacity-50"
              disabled={isLoading}
              type="submit"
            >
              {isLoading ? "Sending..." : "Send Verification Code"}
            </button>
          </form>
        )}

        {step === "otp" && (
          <form className="space-y-8" onSubmit={handleVerifyOtp}>
            <div className="text-center">
              <p className="mb-8 text-gray-600">
                We've sent a verification code to{" "}
                <span className="font-medium text-black">{email}</span>
              </p>

              <div className="flex justify-center gap-3">
                {otp.map((digit, index) => (
                  <input
                    autoComplete="off"
                    className="h-14 w-12 rounded border border-gray-200 text-center text-gray-900 text-xl transition-colors focus:border-black focus:outline-none"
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
            </div>

            <div className="flex items-center justify-between py-4">
              <button
                className="text-gray-600 text-sm transition-colors hover:text-black"
                onClick={() => setStep("email")}
                type="button"
              >
                ← Back to email
              </button>
              <button
                className="text-gray-600 text-sm transition-colors hover:text-black disabled:cursor-not-allowed disabled:opacity-50"
                disabled={isLoading || resendDisabled}
                onClick={handleSendOtp}
                type="button"
              >
                {resendDisabled ? `Resend code (${countdown}s)` : "Resend code"}
              </button>
            </div>

            <button
              className="w-full rounded bg-black px-6 py-4 text-white transition-colors hover:bg-gray-900 disabled:cursor-not-allowed disabled:opacity-50"
              disabled={isLoading || otp.join("").length !== 6}
              type="submit"
            >
              {isLoading ? "Verifying..." : "Verify Code"}
            </button>
          </form>
        )}

        {step === "password" && (
          <form className="space-y-8" onSubmit={handleResetPassword}>
            <div className="space-y-6">
              <div>
                <label
                  className="mb-3 block font-medium text-gray-700 text-sm"
                  htmlFor="new-password"
                >
                  New Password
                </label>
                <div className="relative">
                  <input
                    className={`w-full rounded border px-4 py-4 pr-16 text-gray-900 transition-colors focus:outline-none ${
                      password && isPasswordValid
                        ? "border-green-500"
                        : "border-gray-200 focus:border-black"
                    }`}
                    id="new-password"
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Create a new password"
                    required
                    type={showPassword ? "text" : "password"}
                    value={password}
                  />
                  <div className="absolute inset-y-0 right-0 flex items-center space-x-2 pr-4">
                    {password && isPasswordValid && (
                      <Check className="h-5 w-5 text-green-500" />
                    )}
                    <button
                      onClick={() => setShowPassword(!showPassword)}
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

                {password && (
                  <div className="mt-4 space-y-2">
                    <div
                      className={`flex items-center space-x-2 text-xs ${passwordValidation.length ? "text-green-600" : "text-gray-500"}`}
                    >
                      <Check
                        className={`h-3 w-3 ${passwordValidation.length ? "opacity-100" : "opacity-30"}`}
                      />
                      <span>At least 8 characters</span>
                    </div>
                    <div
                      className={`flex items-center space-x-2 text-xs ${passwordValidation.uppercase ? "text-green-600" : "text-gray-500"}`}
                    >
                      <Check
                        className={`h-3 w-3 ${passwordValidation.uppercase ? "opacity-100" : "opacity-30"}`}
                      />
                      <span>One uppercase letter</span>
                    </div>
                    <div
                      className={`flex items-center space-x-2 text-xs ${passwordValidation.lowercase ? "text-green-600" : "text-gray-500"}`}
                    >
                      <Check
                        className={`h-3 w-3 ${passwordValidation.lowercase ? "opacity-100" : "opacity-30"}`}
                      />
                      <span>One lowercase letter</span>
                    </div>
                    <div
                      className={`flex items-center space-x-2 text-xs ${passwordValidation.number ? "text-green-600" : "text-gray-500"}`}
                    >
                      <Check
                        className={`h-3 w-3 ${passwordValidation.number ? "opacity-100" : "opacity-30"}`}
                      />
                      <span>One number</span>
                    </div>
                    <div
                      className={`flex items-center space-x-2 text-xs ${passwordValidation.special ? "text-green-600" : "text-gray-500"}`}
                    >
                      <Check
                        className={`h-3 w-3 ${passwordValidation.special ? "opacity-100" : "opacity-30"}`}
                      />
                      <span>One special character</span>
                    </div>
                  </div>
                )}
              </div>

              <div>
                <label
                  className="mb-3 block font-medium text-gray-700 text-sm"
                  htmlFor="confirm-new-password"
                >
                  Confirm New Password
                </label>
                <div className="relative">
                  <input
                    className={`w-full rounded border px-4 py-4 pr-16 text-gray-900 transition-colors focus:outline-none ${
                      confirmPassword && passwordsMatch
                        ? "border-green-500"
                        : confirmPassword && !passwordsMatch
                          ? "border-red-500"
                          : "border-gray-200 focus:border-black"
                    }`}
                    id="confirm-new-password"
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Confirm your new password"
                    required
                    type={showConfirmPassword ? "text" : "password"}
                    value={confirmPassword}
                  />
                  <div className="absolute inset-y-0 right-0 flex items-center space-x-2 pr-4">
                    {confirmPassword && passwordsMatch && (
                      <Check className="h-5 w-5 text-green-500" />
                    )}
                    <button
                      onClick={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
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

                {confirmPassword && !passwordsMatch && (
                  <p className="mt-2 text-red-600 text-xs">
                    Passwords do not match
                  </p>
                )}
              </div>
            </div>

            <button
              className="w-full rounded bg-black px-6 py-4 text-white transition-colors hover:bg-gray-900 disabled:cursor-not-allowed disabled:opacity-50"
              disabled={isLoading || !isPasswordValid || !passwordsMatch}
              type="submit"
            >
              {isLoading ? "Resetting..." : "Reset Password"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
