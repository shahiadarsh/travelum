"use client";

import axios from "axios";
import {
  BookOpen,
  Calendar,
  Check,
  CreditCard,
  Download,
  Filter,
  Key,
  Loader2,
  Package,
  SquarePen,
  User,
  X,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { cormorant } from "@/app/fonts";
import CustomArrow from "@/components/ui/CustomArrow";
import PaymentModal from "@/components/ui/PaymentModal";
import { ENV } from "@/config/env.config";
import userAxiosInstance from "@/config/userAxios";
import { useAuth } from "@/hooks/useAuth";

export default function ProfilePage() {
  const { user, isLoading } = useAuth();
  const router = useRouter();
  const [purchasedEditions, setPurchasedEditions] = useState<any[]>([]);
  const [subscriptions, setSubscriptions] = useState<any[]>([]);
  const [loadingEditions, setLoadingEditions] = useState(true);
  const [loadingSubscription, setLoadingSubscription] = useState(true);
  const [showSubscriptionModal, setShowSubscriptionModal] = useState(false);

  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [activeTab, setActiveTab] = useState<
    "library" | "subscriptions" | "transactions"
  >("library");
  const [transactions, setTransactions] = useState<any[]>([]);
  const [magazineFilter, setMagazineFilter] = useState<string>("all");
  const [showMagazineFilter, setShowMagazineFilter] = useState(false);
  const [editingName, setEditingName] = useState(false);
  const [editingEmail, setEditingEmail] = useState(false);
  const [newName, setNewName] = useState(user?.name || "");
  const [newEmail, setNewEmail] = useState(user?.email || "");
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [otpLoading, setOtpLoading] = useState(false);

  const handleDownloadInvoice = async (paymentId: string) => {
    try {
      const response = await userAxiosInstance.get(
        `/user/invoice/${paymentId}`,
        {
          responseType: "blob",
        }
      );

      const blob = new Blob([response.data], { type: "application/pdf" });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `invoice-${paymentId}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);

      toast.success("Invoice downloaded successfully");
    } catch (error: any) {
      console.error("Error downloading invoice:", error);
      toast.error("Failed to download invoice");
    }
  };

  const handleUpdateName = async () => {
    // Validate name contains only alphabetical characters and spaces
    if (!newName.trim() || !/^[A-Za-z\s]+$/.test(newName)) {
      toast.error("Name can only contain alphabetical characters and spaces");
      return;
    }

    try {
      await userAxiosInstance.put("/user/profile", { name: newName });
      // Update localStorage
      const updatedUser = { ...user, name: newName };
      localStorage.setItem("user", JSON.stringify(updatedUser));
      // Trigger auth state change
      window.dispatchEvent(new Event("auth-state-changed"));
      toast.success("Name updated successfully");
      setEditingName(false);
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to update name");
    }
  };

  const handleSendOtpForEmail = async () => {
    try {
      await axios.post(`${ENV.BASE_URL}/user/send-otp`, {
        email: newEmail,
        name: user?.name,
      });
      toast.success("OTP sent to your new email");
      setShowOtpModal(true);
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to send OTP");
    }
  };

  const handleVerifyOtpAndUpdateEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    const otpValue = otp.join("");
    if (otpValue.length !== 6) {
      toast.error("Please enter a valid 6-digit OTP");
      return;
    }

    setOtpLoading(true);
    try {
      await userAxiosInstance.put("/user/profile", {
        email: newEmail,
        otp: otpValue,
      });
      toast.success("Email updated successfully");
      // Update localStorage
      const updatedUser = { ...user, email: newEmail };
      localStorage.setItem("user", JSON.stringify(updatedUser));
      // Trigger auth state change
      window.dispatchEvent(new Event("auth-state-changed"));
      setShowOtpModal(false);
      setEditingEmail(false);
      setOtp(["", "", "", "", "", ""]);
      setNewEmail(newEmail);
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Invalid OTP");
    } finally {
      setOtpLoading(false);
    }
  };

  // Redirect if not authenticated
  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/auth/login");
    }
  }, [user, isLoading, router]);

  // Fetch user data
  useEffect(() => {
    const fetchUserData = async () => {
      if (!user) return;

      try {
        // Validate token by making a request
        const _validateTokenResponse = await userAxiosInstance
          .get("/user/validate-token")
          .catch(async (_error) => {
            // If the token validation fails, the interceptor will handle token refresh
            // We can continue with our requests as the interceptor will retry them
            console.log("Token validation or refresh handled by interceptor");
            return { data: { success: true } }; // Return a dummy response to continue
          });

        // Fetch purchased editions
        const editionsResponse = await userAxiosInstance.get(
          "/user/purchased-editions"
        );
        if (editionsResponse.data.success) {
          setPurchasedEditions(editionsResponse.data.data);
        }

        // Fetch subscriptions
        const subscriptionsResponse = await userAxiosInstance.get(
          "/user/subscriptions"
        );

        if (subscriptionsResponse.data.success) {
          setSubscriptions(subscriptionsResponse.data.data || []);
        }
        setLoadingSubscription(false);

        // Fetch transactions
        const transactionsResponse = await userAxiosInstance.get(
          "/public/transactions/"
        );
        if (transactionsResponse.data.success) {
          setTransactions(transactionsResponse.data.data);
        }
      } catch (error) {
        console.error("Error fetching user data:", error);
        setLoadingSubscription(false);
      } finally {
        setLoadingEditions(false);
      }
    };

    if (user) {
      fetchUserData();
    }
  }, [user]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="animate-spin rounded-full h-8 w-8 border-2 border-[#D6986A] border-t-transparent"></div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header Section */}
      <div className="border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-8 py-16">
          <div className="flex flex-col lg:flex-row gap-12">
            {/* Profile Information */}
            <div className="flex-1">
              <div className="flex items-start gap-3 md:gap-8">
                <div className="relative">
                  <div className="h-20 w-20 md:w-24 md:h-24 bg-gray-50 flex rounded-full items-center justify-center overflow-hidden">
                    {user.avatar ? (
                      <Image
                        alt="Profile"
                        className="w-full h-full object-cover"
                        fill
                        src={user.avatar || "/placeholder.svg"}
                      />
                    ) : (
                      <User className="w-8 h-8 text-gray-400" />
                    )}
                  </div>
                </div>

                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    {editingName ? (
                      <div className="flex items-center gap-2 w-full">
                        <input
                          autoFocus
                          className={`${cormorant.className} text-2xl md:text-4xl font-normal text-black bg-transparent border-b border-gray-300 focus:border-black outline-none flex-1 min-w-0`}
                          onChange={(e) => {
                            // Only allow alphabetical characters and spaces
                            const value = e.target.value;
                            if (value === "" || /^[A-Za-z\s]+$/.test(value)) {
                              setNewName(value);
                            }
                          }}
                          type="text"
                          value={newName}
                        />
                        <button
                          className="text-green-600 hover:text-green-700"
                          onClick={handleUpdateName}
                        >
                          <Check className="w-5 h-5" />
                        </button>
                        <button
                          className="text-gray-500 hover:text-gray-700"
                          onClick={() => {
                            setEditingName(false);
                            setNewName(user.name);
                          }}
                        >
                          <X className="w-5 h-5" />
                        </button>
                      </div>
                    ) : (
                      <div className="flex items-center gap-3">
                        <h1
                          className={`${cormorant.className} text-4xl font-normal text-heading`}
                        >
                          {user.name}
                        </h1>
                        <button
                          className="text-gray-500 hover:text-gray-700"
                          onClick={() => setEditingName(true)}
                        >
                          <SquarePen className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </div>
                  <div className="flex items-center gap-3 mb-6">
                    {editingEmail ? (
                      <div className="flex items-center gap-2">
                        <input
                          autoFocus
                          className="text-gray-600 text-lg bg-transparent border-b border-gray-300 focus:border-black outline-none"
                          onChange={(e) => setNewEmail(e.target.value)}
                          type="email"
                          value={newEmail}
                        />
                        <button
                          className="text-green-600 hover:text-green-700"
                          onClick={handleSendOtpForEmail}
                        >
                          <Check className="w-5 h-5" />
                        </button>
                        <button
                          className="text-gray-500 hover:text-gray-700"
                          onClick={() => {
                            setEditingEmail(false);
                            setNewEmail(user.email);
                          }}
                        >
                          <X className="w-5 h-5" />
                        </button>
                      </div>
                    ) : (
                      <div className="flex items-center gap-3">
                        <p className="text-gray-600 text-lg">{user.email}</p>
                        <button
                          className="text-gray-500 hover:text-gray-700"
                          onClick={() => setEditingEmail(true)}
                        >
                          <SquarePen className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </div>

                  <div className="items-center gap-8 text-sm text-gray-500 hidden md:flex">
                    <div className="flex items-center gap-2">
                      <Package className="w-4 h-4" />
                      <span>{purchasedEditions.length} Editions</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span>
                        Member Since{" "}
                        {new Date(user.createdAt || Date.now()).getFullYear()}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-8 text-sm text-gray-500 md:hidden">
              <div className="flex items-center gap-2">
                <Package className="w-4 h-4" />
                <span>{purchasedEditions.length} Editions</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>
                  Member Since{" "}
                  {new Date(user.createdAt || Date.now()).getFullYear()}
                </span>
              </div>
            </div>

            {/* Account Actions */}
            <div className="lg:w-80">
              <div className="space-y-4">
                <div>
                  <h3
                    className={`${cormorant.className} text-xl font-normal text-heading mb-4`}
                  >
                    Subscriptions
                  </h3>

                  {loadingSubscription ? (
                    <div className="w-full bg-gray-100 px-6 py-4 text-left">
                      <div className="flex items-center justify-between">
                        <div className="animate-pulse bg-gray-300 h-4 w-32 rounded"></div>
                        <div className="animate-spin rounded-full h-4 w-4 border-2 border-gray-300 border-t-transparent"></div>
                      </div>
                      <div className="animate-pulse bg-gray-300 h-3 w-24 rounded mt-2"></div>
                    </div>
                  ) : subscriptions.length > 0 ? (
                    <div className="w-full bg-green-600 text-white px-6 py-4 rounded text-left">
                      <div className="flex items-center justify-between">
                        <span className="font-medium">
                          {subscriptions.length} Active Subscription
                          {subscriptions.length > 1 ? "s" : ""}
                        </span>
                        <div className="w-2 h-2 bg-green-300 rounded-full"></div>
                      </div>
                      <div className="text-sm text-green-100 mt-1">
                        Magazine subscriptions
                      </div>
                    </div>
                  ) : (
                    <Link
                      className="block w-full bg-[#D6986A] text-white px-6 py-4 rounded hover:bg-[#c58a5f] transition-colors text-left"
                      href="/magazine"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-medium">Browse Magazines</span>
                        <div className="w-2 h-2 bg-white/60 rounded-full"></div>
                      </div>
                      <div className="text-sm text-white/80 mt-1">
                        Subscribe to magazines
                      </div>
                    </Link>
                  )}
                </div>

                <Link
                  className="block w-full border border-gray-200 px-6 py-3 hover:bg-gray-50 transition-colors rounded"
                  href="/auth/reset-password"
                >
                  <div className="flex items-center gap-3">
                    <Key className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-700">Reset Password</span>
                  </div>
                </Link>

                {/* <button
                  onClick={() => {
                    localStorage.removeItem("user");
                    localStorage.removeItem("accessToken");
                    localStorage.removeItem("refreshToken");
                    router.push("/");
                  }}
                  className="block w-full border border-gray-200 px-6 py-3 hover:bg-gray-50 transition-colors rounded text-left"
                >
                  <div className="flex items-center gap-3">
                    <LogOut className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-700">Sign Out</span>
                  </div>
                </button> */}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto px-8 py-16">
        {/* Section Header */}
        <div className="mb-12">
          <h2
            className={`${cormorant.className} text-3xl font-normal text-heading mb-4`}
          >
            {activeTab === "library"
              ? "Library"
              : activeTab === "subscriptions"
                ? "Subscriptions"
                : "Transactions"}
          </h2>
          <p className="text-gray-600 max-w-2xl">
            {activeTab === "library"
              ? "Your purchased magazine editions and digital library"
              : activeTab === "subscriptions"
                ? "Your magazine subscriptions and access details"
                : "Complete history of your purchases and subscription payments"}
          </p>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between mb-12">
          <div
            className="flex overflow-x-auto"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            <style jsx>{`
              .hide-scrollbar::-webkit-scrollbar {
                display: none;
              }
            `}</style>
            <div className="flex hide-scrollbar">
              <button
                className={`px-8 py-3 border-b-2 transition-colors whitespace-nowrap text-heading ${
                  activeTab === "library"
                    ? "border-black"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                }`}
                onClick={() => setActiveTab("library")}
              >
                Library
              </button>
              <button
                className={`px-8 py-3 border-b-2 transition-colors whitespace-nowrap text-heading ${
                  activeTab === "subscriptions"
                    ? "border-black"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                }`}
                onClick={() => setActiveTab("subscriptions")}
              >
                Subscriptions
              </button>
              <button
                className={`px-8 py-3 border-b-2 transition-colors whitespace-nowrap text-heading ${
                  activeTab === "transactions"
                    ? "border-black"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                }`}
                onClick={() => setActiveTab("transactions")}
              >
                Transactions
              </button>
            </div>
          </div>

          {activeTab === "library" && purchasedEditions.length > 0 && (
            <div className="relative">
              <button
                className="p-2 rounded bg-[#D6986A]/10 text-[#D6986A] flex items-center gap-2"
                onClick={() => setShowMagazineFilter(!showMagazineFilter)}
              >
                <Filter className="w-5 h-5" />
                <span className="text-sm font-medium hidden sm:inline">
                  {magazineFilter === "all" ? "All Magazines" : magazineFilter}
                </span>
              </button>

              {showMagazineFilter && (
                <div className="absolute top-full right-0 mt-2 w-48 bg-white shadow-lg rounded border border-gray-200 z-30 overflow-hidden">
                  <div className="p-4 space-y-2">
                    <div
                      className={`px-3 py-2 rounded hover:bg-gray-100 cursor-pointer ${
                        magazineFilter === "all"
                          ? "bg-[#D6986A]/10 text-[#D6986A]"
                          : ""
                      }`}
                      onClick={() => {
                        setMagazineFilter("all");
                        setShowMagazineFilter(false);
                      }}
                    >
                      All Magazines
                    </div>
                    {[
                      ...new Set(
                        purchasedEditions
                          .map((p) => p.edition_id?.magazine?.title)
                          .filter(Boolean)
                      ),
                    ].map((magazineName) => (
                      <div
                        className={`px-3 py-2 rounded hover:bg-gray-100 cursor-pointer ${
                          magazineFilter === magazineName
                            ? "bg-[#D6986A]/10 text-[#D6986A]"
                            : ""
                        }`}
                        key={magazineName}
                        onClick={() => {
                          setMagazineFilter(magazineName);
                          setShowMagazineFilter(false);
                        }}
                      >
                        {magazineName}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Content */}
        {activeTab === "library" ? (
          loadingEditions ? (
            <div className="flex justify-center py-20">
              <div className="animate-spin rounded-full h-8 w-8 border-2 border-[#D6986A] border-t-transparent"></div>
            </div>
          ) : purchasedEditions.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {purchasedEditions
                .filter(
                  (purchase) =>
                    magazineFilter === "all" ||
                    purchase.edition_id?.magazine?.title === magazineFilter
                )
                .map((purchase) => (
                  <Link
                    className="group text-left"
                    href={`/magazine/${
                      purchase.edition_id?.magazine?.slug || "unknown"
                    }?edition=${purchase.edition_id?.slug || ""}`}
                    key={purchase._id}
                  >
                    <div className="relative mb-3">
                      <div className="aspect-[3/4] relative rounded overflow-hidden shadow-md">
                        <Image
                          alt={purchase.edition_id?.title || "Edition"}
                          className="object-cover"
                          fill
                          src={
                            purchase.edition_id?.firstPageUrl ||
                            purchase.edition_id?.thumbnail ||
                            "/placeholder.svg"
                          }
                        />
                      </div>
                      <div className="absolute top-2 right-2 p-1.5 bg-green-100 text-green-600 rounded-full shadow-sm">
                        <Check className="w-3 h-3" />
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex flex-col">
                        <h3 className="font-semibold font-cormorant text-xl mb-1 line-clamp-2">
                          {purchase.edition_id?.title}
                        </h3>
                        <p className="text-xs text-gray-500 mb-1">
                          {purchase.edition_id?.magazine?.title}
                        </p>
                        <p className="text-xs uppercase text-gray-600 mb-2">
                          {purchase.edition_id?.publishedDate &&
                          purchase.edition_id.publishedDate.trim() !== ""
                            ? new Date(
                                purchase.edition_id.publishedDate
                              ).toLocaleDateString("en-US", {
                                month: "short",
                                day: "numeric",
                                year: "numeric",
                              })
                            : "No date mentioned"}
                        </p>
                      </div>
                      <CustomArrow size="large" />
                    </div>
                  </Link>
                ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <div className="w-16 h-16 bg-gray-100 flex items-center justify-center mx-auto mb-6 rounded">
                <BookOpen className="w-8 h-8 text-gray-400" />
              </div>
              <h3
                className={`${cormorant.className} text-2xl font-normal text-black mb-4`}
              >
                No Editions Yet
              </h3>
              <p className="text-gray-600 mb-8 max-w-md mx-auto">
                Start building your digital library by purchasing magazine
                editions.
              </p>
            </div>
          )
        ) : activeTab === "subscriptions" ? (
          subscriptions.length > 0 ? (
            <div className="space-y-4">
              {subscriptions.map((subscription) => (
                <Link
                  href={`/magazine/${subscription.magazine_id?.slug || ""}`}
                  className="block border border-gray-200 w-full p-6 rounded hover:bg-gray-50 transition-colors group"
                  key={subscription._id}
                >
                  <div className="flex flex-col md:flex-row items-start gap-6">
                    {/* Magazine Cover */}
                    <div className="w-20 h-28 hidden md:block flex-shrink-0 rounded overflow-hidden bg-gray-200">
                      <Image
                        src={
                          subscription.magazine_id?.thumbnail ||
                          "/placeholder.svg"
                        }
                        alt={subscription.magazine_id?.title || "Magazine"}
                        width={80}
                        height={112}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>

                    {/* Subscription Details */}
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-[#D6986A] transition-colors">
                        {subscription.magazine_id?.title ||
                          "Magazine Subscription"}
                      </h3>
                      <div className="flex items-center gap-4 text-sm text-gray-600 mb-2">
                        <span>Plan: {subscription.plan_name}</span>
                        <span>Period: {subscription.plan_type}</span>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                        <span>
                          Start:{" "}
                          {new Date(subscription.start_date).toLocaleDateString(
                            "en-US",
                            {
                              month: "long",
                              day: "numeric",
                              year: "numeric",
                            }
                          )}
                        </span>
                        <span>
                          End:{" "}
                          {new Date(subscription.end_date).toLocaleDateString(
                            "en-US",
                            {
                              month: "long",
                              day: "numeric",
                              year: "numeric",
                            }
                          )}
                        </span>{" "}
                      </div>
                    </div>

                    {/* Status and Amount */}
                    <div className="text-right flex md:flex-col gap-2">
                      <div
                        className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${
                          subscription.subscription_status === "active" &&
                          new Date(subscription.end_date) > new Date()
                            ? "bg-green-100 text-green-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {subscription.subscription_status === "active" &&
                        new Date(subscription.end_date) > new Date()
                          ? "Active"
                          : "Expired"}
                      </div>
                      <div className="text-lg font-semibold text-gray-900">
                        ₹{subscription.amount?.toLocaleString() || 0}
                      </div>
                    </div>

                    {/* Arrow indicator */}
                    <div className="hidden md:flex items-center self-center">
                      <CustomArrow size="medium" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <div className="w-16 h-16 bg-gray-100 flex items-center justify-center mx-auto mb-6 rounded">
                <svg
                  className="w-8 h-8 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                  />
                </svg>
              </div>
              <h3
                className={`${cormorant.className} text-2xl font-normal text-black mb-4`}
              >
                No Subscriptions Yet
              </h3>
              <p className="text-gray-600 mb-8 max-w-md mx-auto">
                Subscribe to magazines to get unlimited access to all their
                editions.
              </p>
            </div>
          )
        ) : /* Transactions Tab */
        transactions.length > 0 ? (
          <div className="space-y-3">
            {transactions.map((transaction) => (
              <div
                className="relative border border-gray-200 px-4 pb-4 pt-6 rounded hover:bg-gray-50 transition-colors"
                key={transaction._id}
              >
                {(transaction.payment_status === "captured" ||
                  transaction.payment_status === "authorized") && (
                  <div className="absolute top-0 right-0 p-1.5 bg-green-600 text-white rounded-bl-lg">
                    <Check className="w-3 h-3" />
                  </div>
                )}
                <div className="flex flex-col md:flex-row gap-5 md:gap-0 items-start md:items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      {transaction.transaction_type ===
                        "subscription_payment" && (
                        <div className="bg-green-600 text-white text-xs px-2 py-1 rounded">
                          Subscription
                        </div>
                      )}
                    </div>
                    {transaction.transaction_type ===
                      "subscription_payment" && (
                      <div className="text-sm text-gray-600 mb-1 space-y-1">
                        {transaction.plan_name && (
                          <p>
                            <span className="font-semibold">Plan: </span>
                            {transaction.plan_name}
                          </p>
                        )}
                        {(transaction.magazine_name ||
                          transaction.magazine) && (
                          <p>
                            <span className="font-semibold">Magazine: </span>
                            {transaction.magazine_name ||
                              transaction.magazine
                                ?.split("-")
                                .map(
                                  (word: string) =>
                                    word.charAt(0).toUpperCase() + word.slice(1)
                                )
                                .join(" ")}
                          </p>
                        )}
                      </div>
                    )}
                    {transaction.transaction_type !==
                      "subscription_payment" && (
                      <div className=" text-gray-600 mb-1 space-y-1">
                        {transaction.edition_id?.title && (
                          <p>
                            <span className="text-lg text-black">
                              {transaction.edition_id.title}
                            </span>
                          </p>
                        )}
                        {(transaction.magazine_name ||
                          transaction.magazine) && (
                          <p>
                            <span className="font-semibold text-sm">
                              Magazine:{" "}
                            </span>
                            {transaction.magazine_name ||
                              transaction.magazine
                                ?.split("-")
                                .map(
                                  (word: string) =>
                                    word.charAt(0).toUpperCase() + word.slice(1)
                                )
                                .join(" ")}
                          </p>
                        )}
                      </div>
                    )}
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <div>
                        <span className="font-semibold">ID:</span>{" "}
                        <span>{transaction.razorpay_payment_id}</span>
                      </div>
                      <span>
                        {new Date(transaction.createdAt).toLocaleDateString(
                          "en-US",
                          {
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                          }
                        )}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-end w-full md:w-fit gap-3">
                    <div className="text-right">
                      <div className="text-lg font-semibold text-black">
                        ₹{transaction.amount.toLocaleString()}
                      </div>
                      {transaction.card ? (
                        <div className="flex items-center gap-1 text-xs text-gray-500">
                          {transaction.card.network.toLowerCase() ===
                            "mastercard" && (
                            <svg
                              className="w-3 h-3"
                              fill="none"
                              viewBox="0 0 24 24"
                            >
                              <circle cx="9" cy="12" fill="#EB001B" r="6" />
                              <circle cx="15" cy="12" fill="#F79E1B" r="6" />
                              <path
                                d="M12 7.5c1.38 1.5 1.38 4.5 0 6-1.38 1.5-1.38 4.5 0 6"
                                fill="#FF5F00"
                              />
                            </svg>
                          )}
                          {transaction.card.network.toLowerCase() ===
                            "visa" && (
                            <svg
                              className="w-3 h-3"
                              fill="none"
                              viewBox="0 0 24 24"
                            >
                              <rect
                                fill="#1A1F71"
                                height="16"
                                rx="2"
                                width="24"
                                y="4"
                              />
                              <text
                                fill="white"
                                fontSize="8"
                                fontWeight="bold"
                                textAnchor="middle"
                                x="12"
                                y="14"
                              >
                                VISA
                              </text>
                            </svg>
                          )}
                          {transaction.card.network.toLowerCase() ===
                            "rupay" && (
                            <svg
                              className="w-3 h-3"
                              fill="none"
                              viewBox="0 0 24 24"
                            >
                              <rect
                                fill="#097A3E"
                                height="16"
                                rx="2"
                                width="24"
                                y="4"
                              />
                              <text
                                fill="white"
                                fontSize="6"
                                fontWeight="bold"
                                textAnchor="middle"
                                x="12"
                                y="14"
                              >
                                RuPay
                              </text>
                            </svg>
                          )}
                          {transaction.card.network} ••••
                          {transaction.card.last4}
                        </div>
                      ) : (
                        <div className="text-xs text-gray-500 capitalize">
                          {transaction.method}
                        </div>
                      )}
                    </div>
                    {(transaction.payment_status === "captured" ||
                      transaction.payment_status === "authorized") && (
                      <button
                        className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-200 rounded border transition-colors"
                        onClick={() =>
                          handleDownloadInvoice(transaction.razorpay_payment_id)
                        }
                        title="Download Invoice"
                      >
                        <Download className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="w-16 h-16 bg-gray-100 flex items-center justify-center mx-auto mb-6 rounded">
              <CreditCard className="w-8 h-8 text-gray-400" />
            </div>
            <h3
              className={`${cormorant.className} text-2xl font-normal text-black mb-4`}
            >
              No Transactions
            </h3>
            <p className="text-gray-600 max-w-md mx-auto">
              Your payment history will appear here once you make purchases.
            </p>
          </div>
        )}
      </div>

      {/* Subscription Details Modal */}
      {showSubscriptionModal && subscriptions.length > 0 && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
          <div className="bg-white w-full max-w-lg rounded">
            <div className="p-8 border-b border-gray-200 flex justify-between items-center">
              <h2
                className={`${cormorant.className} text-2xl font-normal text-black`}
              >
                Subscription Details
              </h2>
              <button
                className="px-2 hover:bg-gray-100 rounded transition-colors"
                onClick={() => setShowSubscriptionModal(false)}
              >
                <span className="text-gray-400 text-xl">×</span>
              </button>
            </div>

            <div className="p-8">
              <div className="space-y-6">
                <div className="flex justify-between items-center py-3 border-b border-gray-100">
                  <span className="text-gray-600">Plan</span>
                  <span className="text-black font-medium">
                    {subscriptions[0]?.description ||
                      subscriptions[0]?.plan_name ||
                      "Premium Plan"}
                  </span>
                </div>

                <div className="flex justify-between items-center py-3 border-b  border-gray-100">
                  <span className="text-gray-600">Status</span>
                  <span className="bg-green-600 text-white px-3 py-1 text-xs rounded font-medium">
                    ACTIVE
                  </span>
                </div>

                <div className="flex justify-between items-center py-3 border-b border-gray-100">
                  <span className="text-gray-600">Payment Method</span>
                  <span className="text-black capitalize">
                    {subscriptions[0]?.method}
                  </span>
                </div>

                <div className="flex justify-between items-center py-3 border-b border-gray-100">
                  <span className="text-gray-600">Start Date</span>
                  <span className="text-black">
                    {new Date(subscriptions[0]?.start_date).toLocaleDateString(
                      "en-US",
                      {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      }
                    )}
                  </span>
                </div>

                <div className="flex justify-between items-center py-3 border-b border-gray-100">
                  <span className="text-gray-600">End Date</span>
                  <span className="text-black">
                    {new Date(subscriptions[0]?.end_date).toLocaleDateString(
                      "en-US",
                      {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      }
                    )}
                  </span>
                </div>

                <div className="flex justify-between items-center py-3 border-b border-gray-100">
                  <span className="text-gray-600">Amount</span>
                  <span className={`text-lg font-normal text-black`}>
                    ₹{subscriptions[0]?.amount?.toLocaleString() || 0}
                  </span>
                </div>

                {subscriptions[0]?.card && (
                  <div className="flex justify-between items-center py-3 border-b border-gray-100">
                    <span className="text-gray-600">Card</span>
                    <span className="text-black">
                      {subscriptions[0].card.network} ••••{" "}
                      {subscriptions[0].card.last4}
                    </span>
                  </div>
                )}

                <div className="pt-6 border-t border-gray-200">
                  <p className="text-sm text-gray-600 mb-6 text-center">
                    Your subscription provides unlimited access to all magazine
                    editions and premium content.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* OTP Verification Modal */}
      {showOtpModal && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-8 max-w-md w-full">
            <div className="text-center mb-6">
              <h2
                className={`${cormorant.className} text-2xl font-normal text-black mb-4`}
              >
                Verify Your Email
              </h2>
              <p className="text-gray-600">
                Enter the 6-digit code sent to {newEmail}
              </p>
            </div>

            <form
              className="space-y-6"
              onSubmit={handleVerifyOtpAndUpdateEmail}
            >
              <div className="flex justify-center space-x-3">
                {otp.map((digit, index) => (
                  <input
                    className="w-12 h-12 text-center text-xl font-semibold border border-gray-300 rounded focus:border-black focus:outline-none"
                    id={`otp-${index}`}
                    key={index}
                    maxLength={1}
                    onChange={(e) => {
                      const value = e.target.value;
                      if (value && !/^\d+$/.test(value)) return;

                      const newOtp = [...otp];
                      newOtp[index] = value;
                      setOtp(newOtp);

                      if (value && index < 5) {
                        const nextInput = document.getElementById(
                          `otp-${index + 1}`
                        );
                        if (nextInput) nextInput.focus();
                      }
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Backspace" && !otp[index] && index > 0) {
                        const prevInput = document.getElementById(
                          `otp-${index - 1}`
                        );
                        if (prevInput) prevInput.focus();
                      }
                    }}
                    type="text"
                    value={digit}
                  />
                ))}
              </div>

              <div className="flex gap-3">
                <button
                  className="flex-1 px-4 py-3 border border-gray-300 rounded hover:bg-gray-50 transition-colors"
                  onClick={() => {
                    setShowOtpModal(false);
                    setEditingEmail(false);
                    setNewEmail(user.email);
                    setOtp(["", "", "", "", "", ""]);
                  }}
                  type="button"
                >
                  Cancel
                </button>
                <button
                  className="flex-1 px-4 py-3 bg-black text-white rounded hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
                  disabled={otpLoading || otp.join("").length !== 6}
                  type="submit"
                >
                  {otpLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Verifying...
                    </>
                  ) : (
                    "Verify & Update"
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Payment Modal for Subscription Plans */}
      <PaymentModal
        editionPrice={0}
        editionTitle="Subscription Plans"
        isOpen={showPaymentModal}
        onClose={() => setShowPaymentModal(false)}
        showSinglePurchase={false}
      />
    </div>
  );
}
