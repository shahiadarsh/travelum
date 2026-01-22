"use client";
import { BookOpenText, Check, ChevronRight, Crown, Filter } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import HTMLFlipBook from "react-pageflip";
import { toast } from "sonner";
import { cormorant } from "@/app/fonts";
import { images } from "@/assets/images";
import Footer from "@/components/shared/Footer";
import { BreadCrumb } from "@/components/ui/BreadCrumb";
import CustomArrow from "@/components/ui/CustomArrow";
import PaymentModal from "@/components/ui/PaymentModal";

import axiosInstance from "@/config/axios";
import userAxiosInstance from "@/config/userAxios";
import { useAuth } from "@/hooks/useAuth";

type TEdition = {
  _id: string;
  title: string;
  slug: string;
  thumbnail: string;
  createdAt: string;
  publishedDate: string;
  price: { $numberDecimal: string };
  firstPageUrl?: string;
};

type TMagazine = {
  _id: string;
  title: string;
  description: string;
  thumbnail: string;
  createdAt: string;
  slug: string;
  category: string;
  isFeatured: boolean;
};

export default function MagazinePage() {
  const params = useParams();
  const router = useRouter();
  const magazineSlug = params.slug ?? "";
  const { user } = useAuth();
  const [editions, setEditions] = useState<TEdition[]>([]);
  const [selectedEditionSlug, setSelectedEditionSlug] = useState<string | null>(
    null
  );
  const [loading, setLoading] = useState(true);
  const [magazine, setMagazine] = useState<TMagazine | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [hasMorePages, setHasMorePages] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [sortOrder, setSortOrder] = useState<"newest" | "oldest">("newest");
  const [openDropdown, setOpenDropdown] = useState<boolean>(false);
  const [paymentModal, setPaymentModal] = useState<{
    isOpen: boolean;
    edition: any;
  }>({ isOpen: false, edition: null });
  const [filter, setFilter] = useState<"all" | "purchased" | "available">(
    "all"
  );
  const [showFilterDropdown, setShowFilterDropdown] = useState(false);
  const [relatedMagazines, setRelatedMagazines] = useState<TMagazine[]>([]);

  const [selectedEdition, setSelectedEdition] = useState<TEdition | null>(null);
  const [showFlipbook, setShowFlipbook] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [editionPages, setEditionPages] = useState<any[]>([]);
  const [totalCount, setTotalCount] = useState(1);
  const [showThumbnails, setShowThumbnails] = useState(false);
  const flipBookRef = useRef<any>(null);
  const [isPreviewMode, setIsPreviewMode] = useState(false);

  const filterOptions = [
    { value: "all", label: "All Editions" },
    { value: "purchased", label: "Purchased" },
    { value: "available", label: "Available" },
  ];

  // Fetch magazine meta
  const fetchMagazines = async () => {
    try {
      const { data } = await axiosInstance.get(
        `/public/magazines/${magazineSlug}`
      );
      setMagazine(data.data);
    } catch (error) {
      console.log(error);
    }
  };

  // Fetch editions with pagination
  const fetchEditions = async (page: number = 1, append: boolean = false) => {
    if (!magazineSlug) return;

    if (!append) setLoading(true);
    else setLoadingMore(true);

    const isLoggedIn = !!localStorage.getItem("accessToken");

    try {
      const response = isLoggedIn
        ? await userAxiosInstance.get(
            `/user/editions/${magazineSlug}?pageNumber=${page}`
          )
        : await axiosInstance.get(
            `/public/editions/${magazineSlug}?pageNumber=${page}`
          );

      if (response.data.success) {
        const newEditions = response.data.data;
        const totalPages = response.data.totalPages || 1;

        if (append) {
          setEditions((prev) => [...prev, ...newEditions]);
        } else {
          setEditions(newEditions);
        }

        setHasMorePages(page < totalPages);
      }
    } catch (err) {
      console.error("Error fetching editions:", err);
      if (isLoggedIn) {
        // Fallback to public editions
        try {
          const response = await axiosInstance.get(
            `/public/editions/${magazineSlug}?pageNumber=${page}`
          );
          if (response.data.success) {
            const newEditions = response.data.data;
            const totalPages = response.data.totalPages || 1;

            if (append) {
              setEditions((prev) => [...prev, ...newEditions]);
            } else {
              setEditions(newEditions);
            }

            setHasMorePages(page < totalPages);
          }
        } catch (publicErr) {
          console.error("Error fetching public editions:", publicErr);
        }
      }
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  };

  // Initial fetch
  useEffect(() => {
    fetchEditions(1, false);
  }, [magazineSlug]);

  // Fetch magazine data
  useEffect(() => {
    if (magazineSlug) fetchMagazines();
  }, [magazineSlug]);

  // Fullscreen change listener
  useEffect(() => {
    const handleFullscreenChange = () => {
      const isFS =
        document.fullscreenElement ||
        (document as any).webkitFullscreenElement ||
        (document as any).mozFullScreenElement ||
        (document as any).msFullscreenElement;
      if (!isFS) {
        // Exited fullscreen
        setIsFullscreen(false);
        setShowFlipbook(false);
        document.body.style.overflow = "";
      } else {
        setIsFullscreen(true);
      }
    };

    document.addEventListener("fullscreenchange", handleFullscreenChange);
    document.addEventListener("webkitfullscreenchange", handleFullscreenChange);
    document.addEventListener("mozfullscreenchange", handleFullscreenChange);
    document.addEventListener("MSFullscreenChange", handleFullscreenChange);

    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
      document.removeEventListener(
        "webkitfullscreenchange",
        handleFullscreenChange
      );
      document.removeEventListener(
        "mozfullscreenchange",
        handleFullscreenChange
      );
      document.removeEventListener(
        "MSFullscreenChange",
        handleFullscreenChange
      );
    };
  }, []);

  // Fetch related magazines
  useEffect(() => {
    if (!magazineSlug) return;

    axiosInstance
      .get(`/public/magazines/${magazineSlug}/related`)
      .then((response) => {
        if (response.data.success) {
          setRelatedMagazines(response.data.data);
        }
      })
      .catch((err) => console.error("Error fetching related magazines:", err));
  }, [magazineSlug]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        openDropdown &&
        !(event.target as Element).closest(".dropdown-container")
      ) {
        setOpenDropdown(false);
      }
      if (
        showFilterDropdown &&
        !(event.target as Element).closest(".relative")
      ) {
        setShowFilterDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [openDropdown, showFilterDropdown]);

  // Check if user has active subscription
  const hasActiveSubscription = editions.some(
    (edition: any) => edition.hasSubscription
  );

  // Filter and sort editions
  const filteredAndSortedEditions = [...editions]
    .filter((edition) => {
      if (filter === "all") return true;
      const editionData = edition as any;

      // If user has subscription, all editions are accessible
      if (hasActiveSubscription) {
        return filter === "purchased";
      }

      // Otherwise check individual access
      const hasAccess =
        (editionData.hasAccess === true &&
          editionData.isPurchased === true &&
          editionData.accessStatus === "granted") ||
        editionData.isFree === true;

      return filter === "purchased" ? hasAccess : !hasAccess;
    })
    .sort((a, b) => {
      const dateA =
        a.publishedDate && a.publishedDate.trim() !== ""
          ? new Date(a.publishedDate).getTime()
          : 0;
      const dateB =
        b.publishedDate && b.publishedDate.trim() !== ""
          ? new Date(b.publishedDate).getTime()
          : 0;
      return sortOrder === "newest" ? dateB - dateA : dateA - dateB;
    });

  // Get featured edition (selected or latest)
  const latestEdition = selectedEditionSlug
    ? filteredAndSortedEditions.find(
        (edition) => edition.slug === selectedEditionSlug
      ) || filteredAndSortedEditions[0]
    : filteredAndSortedEditions[0];

  const goToPage = (pageNumber: number) => {
    if (flipBookRef.current?.pageFlip()) {
      flipBookRef.current.pageFlip().flip(pageNumber);
    }
  };

  const handlePreview = async () => {
    if (!latestEdition) return;
    try {
      const response = await axiosInstance.get(
        `/public/editions/edition/${latestEdition.slug}/preview-pages`
      );
      if (response.data.success) {
        const pages = response.data.data;
        setEditionPages(pages);
        setTotalCount(pages.length);
        setIsPreviewMode(true);
        setTimeout(() => {
          document.body.style.overflow = "hidden";
          setShowFlipbook(true);
          setIsFullscreen(true);
          const el = document.documentElement;
          if (el.requestFullscreen) el.requestFullscreen();
          else if ((el as any).webkitRequestFullscreen)
            (el as any).webkitRequestFullscreen();
          else if ((el as any).mozRequestFullScreen)
            (el as any).mozRequestFullScreen();
          else if ((el as any).msRequestFullscreen)
            (el as any).msRequestFullscreen();
          else {
            setShowFlipbook(false);
            setIsFullscreen(false);
            document.body.style.overflow = "";
          }
        }, 100);
      }
    } catch (error) {
      console.error("Error fetching preview pages:", error);
      toast.error("Preview not available");
    }
  };

  useEffect(() => {
    if (!selectedEdition) return;
    handlePayment(Number(selectedEdition.price.$numberDecimal));
  }, [selectedEdition]);

  const handlePayment = async (amount: number) => {
    if (loading || !selectedEdition) return;
    setLoading(true);

    try {
      const orderResponse = await userAxiosInstance.post(
        "/user/payment/create-razorpay-order",
        {
          amount,
          currency: "INR",
          type: "single",
          editionId: selectedEdition._id,
          magazineSlug,
        }
      );

      const responseData = orderResponse.data.data;
      const orderId = responseData.orderId;

      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: amount * 100,
        currency: "INR",
        name: "Travelum",
        order_id: orderId,
        method: {
          upi: true,
          card: true,
          netbanking: true,
          wallet: true,
        },
        handler: async (response: any) => {
          try {
            await userAxiosInstance.post("/user/payment/verify-razorpay", {
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              editionThumbnail:
                selectedEdition.firstPageUrl || selectedEdition.thumbnail,
            });

            toast.success(
              "Payment successful! You now have access to the content."
            );
            setSelectedEdition(null);
            setLoading(false);
            fetchEditions(1, false);
            router.refresh();
          } catch (error: any) {
            console.error("Payment verification error:", error);
            toast.error(
              error.response?.data?.message ||
                "Payment verification failed. Please contact support."
            );
            setSelectedEdition(null);
            setLoading(false);
          }
        },
        prefill: {
          name: "",
          email: "",
          contact: "",
        },
        modal: {
          ondismiss: async () => {
            try {
              await userAxiosInstance.post("/user/payment/cancel-order", {
                razorpay_order_id: orderId,
              });
              setSelectedEdition(null);
            } catch (error) {
              console.error("Failed to cancel order:", error);
            }
            setLoading(false);
          },
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
      setLoading(false);
    } catch (error: any) {
      console.error("Payment creation error:", error);
      const errorMessage =
        error.response?.data?.message ||
        "Failed to create payment order. Please try again.";
      toast.error(errorMessage);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <>
        <div className="flex justify-center items-center h-screen">
          <p>Loading…</p>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <div className="box1">
        <div className="mx-auto px-2 pt-2">
          <BreadCrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Magazine", href: "/magazine" },
              {
                label: Array.isArray(magazine?.title)
                  ? magazine?.title[0]
                  : magazine?.title || magazineSlug,
              },
            ]}
          />
        </div>
      </div>

      {/* Main Content */}
      <div className="md:px-24 mx-auto px-4 py-12">
        {/* Featured Edition Section */}
        {editions.length === 0 ? (
          <div className="flex flex-col lg:flex-row gap-24 mb-20">
            {/* Magazine Cover Skeleton */}
            <div className="flex-shrink-0">
              <div className="h-[33rem] w-[23rem] bg-gray-200 rounded overflow-hidden shadow-lg mx-auto lg:mx-0 flex items-center justify-center">
                <span className="text-gray-400 text-lg">Coming Soon</span>
              </div>
            </div>
            {/* Content Skeleton */}
            <div className="flex-1">
              <div className="">
                <h1 className="text-4xl font-cormorant font-bold text-gray-400 mb-2">
                  {magazine?.title}{" "}
                  <span className="text-xl font-semibold font-sans">
                    (Coming Soon)
                  </span>
                </h1>
                <p className="text-gray-400 font-opensans text-base uppercase">
                  Stay Tuned
                </p>
              </div>
              <div className="h-px bg-gray-300 my-8"></div>
              <div className="mb-8 2xl:w-[75%]">
                <h2 className="text-2xl font-cormorant font-semibold text-gray-400 mb-4">
                  Content Coming Soon
                </h2>
              </div>
            </div>
          </div>
        ) : (
          latestEdition && (
            <div className="flex flex-col lg:flex-row gap-24 mb-20">
              {/* Magazine Cover */}
              <div className="flex-shrink-0">
                <div className="h-[33rem] w-[23rem] relative rounded overflow-hidden shadow-lg mx-auto lg:mx-0">
                  <Image
                    alt={latestEdition.title}
                    className="object-cover"
                    fill
                    src={
                      latestEdition.firstPageUrl ||
                      latestEdition.thumbnail ||
                      "/placeholder.svg"
                    }
                  />
                </div>
                {(() => {
                  const editionData = latestEdition as any;
                  const hasAccess =
                    hasActiveSubscription ||
                    (editionData.hasAccess === true &&
                      editionData.isPurchased === true) ||
                    editionData.isFree === true;

                  if (!hasAccess) {
                    return (
                      <div className="text-center mt-4">
                        <button
                          className="text-gray-600 hover:text-gray-800 flex items-center gap-1 mx-auto transition-colors"
                          onClick={handlePreview}
                        >
                          Preview
                          <ChevronRight size={16} />
                        </button>
                      </div>
                    );
                  }
                  return null;
                })()}
              </div>

              {/* Content */}
              <div className="flex-1">
                {/* Header */}
                <div className="">
                  <h1 className="text-4xl font-cormorant font-bold mb-2 text-heading">
                    {magazine?.title}{" "}
                  </h1>
                  <span className="text-4xl font-cormorant font-bold text-gray-600">
                    {latestEdition.title}
                  </span>
                  <p className="text-gray-700 font-opensans text-base uppercase mt-2">
                    {latestEdition.publishedDate &&
                    latestEdition.publishedDate.trim() !== ""
                      ? new Date(
                          latestEdition.publishedDate
                        ).toLocaleDateString("en-US", {
                          month: "long",
                          day: "numeric",
                          year: "numeric",
                        })
                      : "No date mentioned"}
                  </p>
                </div>
                <div className="h-px bg-gray-300 my-8"></div>
                {(() => {
                  const editionData = latestEdition as any;
                  const hasAccess =
                    hasActiveSubscription ||
                    (editionData.hasAccess === true &&
                      editionData.isPurchased === true) ||
                    editionData.isFree === true;

                  if (hasAccess) {
                    return (
                      <div className="mb-8 2xl:w-[75%]">
                        <div className="text-center p-8 bg-green-50 rounded border border-green-200">
                          <div className="mb-4">
                            <Check className="w-12 h-12 text-green-600 mx-auto mb-3" />
                            <h3 className="text-xl font-semibold text-green-800 mb-2">
                              You have access to this edition
                            </h3>
                            <div className="space-y-1">
                              <p className="text-green-600 text-sm">
                                {hasActiveSubscription
                                  ? "Included in your subscription"
                                  : editionData.isFree
                                    ? "Free edition"
                                    : "Purchased edition"}
                              </p>
                            </div>
                          </div>
                          <button
                            className="bg-green-600 text-white px-6 py-3 rounded hover:bg-green-700 transition-colors font-medium flex items-center gap-2 mx-auto"
                            onClick={async () => {
                              // Fetch edition pages
                              try {
                                const response = await axiosInstance.get(
                                  `/public/editions/edition/${latestEdition.slug}/pages`
                                );
                                if (response.data.success) {
                                  const { pages, totalCount } =
                                    response.data.data;
                                  setEditionPages(pages);
                                  setTotalCount(totalCount);
                                  setIsPreviewMode(false);
                                  // Start fullscreen mode
                                  setTimeout(() => {
                                    document.body.style.overflow = "hidden";
                                    setShowFlipbook(true);
                                    setIsFullscreen(true);
                                    const el = document.documentElement;
                                    if (el.requestFullscreen)
                                      el.requestFullscreen();
                                    else if (
                                      (el as any).webkitRequestFullscreen
                                    )
                                      (el as any).webkitRequestFullscreen();
                                    else if ((el as any).mozRequestFullScreen)
                                      (el as any).mozRequestFullScreen();
                                    else if ((el as any).msRequestFullscreen)
                                      (el as any).msRequestFullscreen();
                                    else {
                                      setShowFlipbook(false);
                                      setIsFullscreen(false);
                                      document.body.style.overflow = "";
                                    }
                                  }, 100);
                                }
                              } catch (error) {
                                console.error("Error fetching pages:", error);
                              }
                            }}
                          >
                            <BookOpenText className="w-4 h-4" />
                            Read this Edition
                          </button>
                        </div>

                        {/* Pricing Information Box */}
                        {/* <div className="mt-4 p-4 bg-gray-50 rounded border">
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-600">
                              Edition Price:
                            </span>
                            <span className="font-semibold">
                              ₹{latestEdition.price.$numberDecimal}
                            </span>
                          </div>
                          {hasActiveSubscription ? (
                            <div className="flex items-center justify-between text-sm mt-2 pt-2 border-t">
                              <span className="text-gray-600">You Saved:</span>
                              <span className="font-semibold text-green-600">
                                ₹{latestEdition.price.$numberDecimal} (Free with
                                subscription)
                              </span>
                            </div>
                          ) : (
                            <div className="flex items-center justify-between text-sm mt-2 pt-2 border-t">
                              <span className="text-gray-600">You Paid:</span>
                              <span className="font-semibold text-blue-600">
                                ₹{latestEdition.price.$numberDecimal}
                              </span>
                            </div>
                          )}
                        </div> */}
                      </div>
                    );
                  }

                  return (
                    <>
                      {/* Go Unlimited Section */}
                      <div className=" 2xl:w-[75%]">
                        <h2 className="text-2xl font-cormorant font-semibold text-black mb-2">
                          Subscribe to {magazine?.title}
                        </h2>
                        <p className="text-gray-600 mb-8">
                          With a subscription you can access all editions of{" "}
                          {magazine?.title} for no extra cost until your
                          subscription period ends.
                        </p>
                        <button
                          className="bg-[#D6986A] rounded group text-white px-5 py-3 hover:bg-[#c58a5f] transition-colors !flex items-center gap-2"
                          onClick={() => {
                            if (!user) {
                              router.push("/auth/login");
                              return;
                            }

                            setPaymentModal({
                              isOpen: true,
                              edition: null,
                            });
                          }}
                        >
                          {user ? "Subscribe" : "Sign in to Subscribe"}
                          <CustomArrow
                            className="ml-2"
                            direction="left"
                            size="large"
                          />
                        </button>
                      </div>
                      <div className="flex items-center gap-4 my-8">
                        <div className="h-px bg-gray-300 flex-1"></div>
                        <div className="text-center uppercase text-gray-500">
                          Or
                        </div>
                        <div className="h-px bg-gray-300 flex-1"></div>
                      </div>
                      {/* Single Edition Purchase */}
                      <div className="mb-8 2xl:w-[75%]">
                        <h2 className="text-2xl font-cormorant font-semibold text-black mb-4">
                          Buy Single Edition
                        </h2>
                        <div className="flex items-center justify-between p-4 bg-white rounded border border-gray-200">
                          <div>
                            <p className="font-medium text-gray-900">
                              One-time purchase
                            </p>
                            <p className="text-sm text-gray-500">
                              Lifetime access
                            </p>
                            <p className="text-xs text-gray-400 mt-1">
                              Will be added to your personal library
                            </p>
                          </div>
                          <div className="flex items-center gap-4">
                            <span className="text-xl text-black">
                              ₹{latestEdition.price.$numberDecimal}
                            </span>
                            <button
                              className="bg-[#D6986A] text-white px-4 py-2 rounded hover:bg-[#c58a5f] transition-colors text-sm font-medium"
                              onClick={() => {
                                if (!user) {
                                  router.push("/auth/login");
                                  return;
                                }
                                setSelectedEdition(latestEdition);
                              }}
                            >
                              {user ? "Buy Now" : "Sign in"}
                            </button>
                          </div>
                        </div>
                      </div>
                    </>
                  );
                })()}
              </div>
            </div>
          )
        )}

        {/* Summary Section */}
        {magazine?.description && (
          <div className="mb-16">
            <h2 className="text-3xl font-cormorant font-bold mb-4 text-heading">
              About {magazine.title}:
            </h2>
            <div className="bg-gray-100 p-1.5 text-sm uppercase rounded mb-4 w-fit">
              Category: {magazine.category}
            </div>
            <p className="text-gray-700 leading-relaxed">
              {magazine.description}
            </p>
          </div>
        )}

        {/* All Magazines Section */}
        <div>
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold font-cormorant text-heading">
              All Editions of {magazine?.title}
            </h2>
            <div className="flex items-center gap-3">
              {/* Filter Dropdown */}
              <div className="relative">
                <button
                  className="p-2 rounded bg-[#D6986A]/10 text-[#D6986A] flex items-center gap-2"
                  onClick={() => setShowFilterDropdown(!showFilterDropdown)}
                >
                  <Filter className="w-5 h-5" />
                  <span className="text-sm font-medium hidden sm:inline">
                    {filterOptions.find((option) => option.value === filter)
                      ?.label || "Filter"}
                  </span>
                </button>

                {showFilterDropdown && (
                  <div className="absolute top-full right-0 mt-2 w-48 bg-white shadow-lg rounded border border-gray-200 z-30 overflow-hidden">
                    <div className="p-4 space-y-4">
                      <div>
                        <span className="text-sm font-medium text-gray-700 block mb-2">
                          Filter by
                        </span>
                        <div className="space-y-2">
                          {filterOptions.map((option) => (
                            <div
                              className={`px-3 py-2 rounded hover:bg-gray-100 cursor-pointer ${
                                filter === option.value
                                  ? "bg-[#D6986A]/10 text-[#D6986A]"
                                  : ""
                              }`}
                              key={option.value}
                              onClick={() => {
                                setFilter(option.value as any);
                                setShowFilterDropdown(false);
                              }}
                            >
                              {option.label}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Sort Dropdown */}
              <div className="relative">
                <button
                  className="p-2 rounded bg-[#D6986A]/10 text-[#D6986A] flex items-center gap-2 dropdown-container"
                  onClick={() => setOpenDropdown(!openDropdown)}
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                    ></path>
                  </svg>
                  <span className="text-sm font-medium hidden sm:inline">
                    Sort
                  </span>
                </button>

                {openDropdown && (
                  <div className="absolute top-full right-0 mt-2 w-48 bg-white shadow-lg rounded border border-gray-200 z-30 dropdown-container">
                    <div className="p-4 space-y-4">
                      <div>
                        <span className="text-sm font-medium text-gray-700 block mb-2">
                          Sort by
                        </span>
                        <div className="space-y-2">
                          <div
                            className={`px-3 py-2 rounded hover:bg-gray-100 cursor-pointer ${
                              sortOrder === "newest"
                                ? "bg-[#D6986A]/10 text-[#D6986A]"
                                : ""
                            }`}
                            onClick={(e) => {
                              e.stopPropagation();
                              setSortOrder("newest");
                              setOpenDropdown(false);
                            }}
                          >
                            Newest First
                          </div>
                          <div
                            className={`px-3 py-2 rounded hover:bg-gray-100 cursor-pointer ${
                              sortOrder === "oldest"
                                ? "bg-[#D6986A]/10 text-[#D6986A]"
                                : ""
                            }`}
                            onClick={(e) => {
                              e.stopPropagation();
                              setSortOrder("oldest");
                              setOpenDropdown(false);
                            }}
                          >
                            Oldest First
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Magazines Grid */}
          {filteredAndSortedEditions.filter(
            (edition) => edition._id !== latestEdition?._id
          ).length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
              {filteredAndSortedEditions
                .filter((edition) => edition._id !== latestEdition?._id)
                .slice(0, 4)
                .map((edition) => (
                  <button
                    className="group text-left"
                    key={edition._id}
                    onClick={() => {
                      setSelectedEditionSlug(edition.slug);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                  >
                    <div className="relative mb-3">
                      <div className="aspect-[3/4] relative rounded overflow-hidden shadow-md">
                        <Image
                          alt={edition.title}
                          className="object-cover"
                          fill
                          src={
                            edition.firstPageUrl ||
                            edition.thumbnail ||
                            "/placeholder.svg"
                          }
                        />
                      </div>
                      {(() => {
                        const editionData = edition as any;
                        const hasAccess =
                          editionData.hasAccess === true ||
                          editionData.isFree === true;

                        if (hasAccess) {
                          return (
                            <div className="absolute top-2 right-2 p-1.5 bg-green-100 text-green-600 rounded-full shadow-sm">
                              <Check className="w-3 h-3" />
                            </div>
                          );
                        }

                        return (
                          <div className="absolute top-2 right-2 p-1.5 bg-yellow-100 text-yellow-600 rounded-full shadow-sm">
                            <Crown className="w-3 h-3" />
                          </div>
                        );
                      })()}
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex flex-col">
                        <h3 className="font-semibold font-cormorant  text-xl mb-1 line-clamp-2 text-heading">
                          {edition.title}
                        </h3>
                        <p className="text-xs uppercase text-gray-600 mb-2">
                          {edition.publishedDate &&
                          edition.publishedDate.trim() !== ""
                            ? new Date(
                                edition.publishedDate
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
                  </button>
                ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <h3 className="text-2xl font-semibold text-gray-800 mb-4">
                {editions.length === 0 ? "Coming Soon" : "No Other Editions"}
              </h3>
              <p className="text-gray-500 max-w-md mx-auto text-sm">
                {editions.length === 0
                  ? "New editions will be available soon."
                  : "This magazine currently has only one edition available."}
              </p>
            </div>
          )}

          {/* Load More Button */}
          {hasMorePages && (
            <div className="text-center mt-8">
              <button
                className="bg-[#D6986A] text-white px-6 py-3 hover:bg-[#c58a5f] transition-colors flex items-center gap-2 mx-auto disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={loadingMore}
                onClick={() => {
                  const nextPage = currentPage + 1;
                  setCurrentPage(nextPage);
                  fetchEditions(nextPage, true);
                }}
              >
                {loadingMore ? "Loading..." : "Load More"}
                {!loadingMore && <CustomArrow size="large" />}
              </button>
            </div>
          )}
        </div>

        {/* Related Magazines Section */}
        {relatedMagazines.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-bold font-cormorant mb-8 text-heading">
              Related Magazines
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {relatedMagazines.map((relatedMagazine) => (
                <Link
                  className="group"
                  href={`/magazine/${relatedMagazine.slug}`}
                  key={relatedMagazine._id}
                >
                  <div className="relative mb-3">
                    <div className="aspect-[3/4] relative rounded-lg overflow-hidden shadow-md">
                      <Image
                        alt={relatedMagazine.title}
                        className="object-cover"
                        fill
                        src={relatedMagazine.thumbnail || "/placeholder.svg"}
                      />
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex flex-col">
                      <h3 className="font-semibold font-cormorant text-xl mb-1 line-clamp-2 text-heading">
                        {relatedMagazine.title}
                      </h3>
                    </div>
                    <CustomArrow size="large" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      <PaymentModal
        editionId={paymentModal.edition?._id}
        editionPrice={paymentModal.edition?.price?.$numberDecimal || 0}
        editionTitle={paymentModal.edition?.title || ""}
        isOpen={paymentModal.isOpen}
        magazineSlug={
          Array.isArray(magazineSlug) ? magazineSlug[0] : magazineSlug
        }
        magazineId={magazine?._id}
        onClose={() => {
          setPaymentModal({ isOpen: false, edition: null });
        }}
      />

      {/* Fullscreen Flipbook */}
      {showFlipbook && isFullscreen && (
        <div
          className="w-full h-full"
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            zIndex: 9999,
            background: "#f2f2f2",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            padding: "20px",
            width: "100vw",
            height: "100vh",
            overflow: "hidden",
          }}
        >
          <HTMLFlipBook
            autoSize
            className="mx-auto"
            clickEventForward
            disableFlipByClick={false}
            drawShadow
            flippingTime={1000}
            height={733}
            maxHeight={1533}
            maxShadowOpacity={0.5}
            maxWidth={1000}
            minHeight={400}
            minWidth={315}
            mobileScrollSupport
            onFlip={(e: any) => setCurrentPage(e.data)}
            ref={flipBookRef}
            showCover={false}
            showPageCorners={false}
            size="stretch"
            startPage={0}
            startZIndex={0}
            style={{
              maxWidth: "90vw",
              maxHeight: "80vh",
            }}
            swipeDistance={0}
            useMouseEvents
            usePortrait={false}
            width={550}
          >
            {totalCount > 0 ? (
              new Array(totalCount).fill(null).map((_, i) => {
                return (
                  <div className="page" key={i}>
                    <div className="page-content">
                      <div className="page-image">
                        {i < editionPages.length ? (
                          <div className="relative w-full h-full">
                            <Image
                              alt={`Page ${editionPages[i].pageNumber}`}
                              blurDataURL={images.grayPaperBg}
                              height={1754}
                              priority={Math.abs(i - currentPage) <= 1}
                              src={editionPages[i].pageUrl}
                              style={{
                                width: "100%",
                                height: "100%",
                                objectFit: "contain",
                              }}
                              width={1240}
                            />
                            <div className="absolute top-4 left-4 text-gray-400/50 text-sm font-semibold select-none pointer-events-none">
                              {user?.email}
                            </div>

                            {/* Preview overlay on last page */}
                            {isPreviewMode && i === editionPages.length - 1 && (
                              <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center z-10">
                                <h3
                                  className={`${cormorant.className} text-2xl 2xl:text-4xl font-semibold mb-2 2xl:mb-8 text-white`}
                                >
                                  Your Free Preview has Ended
                                </h3>
                                <div className="bg-black/50 rounded py-5 px-8 2xl:p-8 max-w-md mx-4 text-center border border-white/20">
                                  <div className="mb-8">
                                    <h4
                                      className={`${cormorant.className} text-2xl 2xl:text-4xl font-bold mb-4 text-white`}
                                    >
                                      Travellum <span className="">Gold</span>
                                    </h4>
                                    <p className="text-white/90 mb-6 leading-relaxed text-sm 2xl:text-md">
                                      Get unlimited access to all magazines and
                                      it&apos;s latest editions
                                    </p>
                                    <button
                                      className="w-full text-sm 2xl:text-md px-6 py-3 bg-[#D6986A] border border-[#D6986A] text-white rounded hover:bg-[#D6986A] transition-colors font-medium mb-4 flex items-center justify-center gap-2"
                                      onClick={() => {
                                        document.exitFullscreen?.();
                                        setShowFlipbook(false);
                                        setIsFullscreen(false);
                                        document.body.style.overflow = "";
                                        if (!user) {
                                          localStorage.setItem(
                                            "redirectUrl",
                                            location.pathname
                                          );
                                          router.push("/auth/login");
                                          return;
                                        }
                                        setPaymentModal({
                                          isOpen: true,
                                          edition: null,
                                        });
                                      }}
                                    >
                                      {user
                                        ? "View All Plans"
                                        : "Sign in to View Plans"}{" "}
                                      <span className="text-white">→</span>
                                    </button>
                                  </div>

                                  <div className="flex items-center justify-center mb-6">
                                    <div className="flex-1 h-px bg-white/30"></div>
                                    <span className="px-4 text-white/70 text-sm 2xl:text-lg">
                                      OR
                                    </span>
                                    <div className="flex-1 h-px bg-white/30"></div>
                                  </div>

                                  <div>
                                    <h4 className="text-sm 2xl:text-xl font-semibold mb-4 text-white">
                                      Buy this single edition
                                    </h4>
                                    <button
                                      className="w-full px-6 py-2 2xl:py-3 border-[1px] text-sm 2xl:text-md border-[#D6986A] text-[#D6986A] rounded hover:bg-[#D6986A] hover:text-white transition-colors font-medium flex items-center justify-center gap-2"
                                      onClick={() => {
                                        document.exitFullscreen?.();
                                        setShowFlipbook(false);
                                        setIsFullscreen(false);
                                        document.body.style.overflow = "";
                                        if (!user) {
                                          localStorage.setItem(
                                            "redirectUrl",
                                            location.pathname
                                          );
                                          router.push("/auth/login");
                                          return;
                                        }
                                        setSelectedEdition(latestEdition);
                                      }}
                                    >
                                      Buy Now <span className="text-lg">→</span>
                                    </button>
                                  </div>
                                </div>
                              </div>
                            )}
                          </div>
                        ) : (
                          <div
                            style={{
                              minWidth: "100%",
                              minHeight: "100%",
                              backgroundColor: "#f5f5f5",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              color: "#999",
                            }}
                          ></div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })
            ) : (
              <span>---</span>
            )}
          </HTMLFlipBook>

          {/* Top toolbar */}
          <div className="fixed top-4 right-4 flex space-x-2">
            <button
              className="p-2 bg-white/80 hover:bg-white rounded-full shadow-lg transition-colors"
              onClick={() => {
                document.exitFullscreen?.();
                setShowFlipbook(false);
                setIsFullscreen(false);
                document.body.style.overflow = "";
              }}
              title="Exit fullscreen"
            >
              <svg
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M6 18L18 6M6 6l12 12"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                />
              </svg>
            </button>
          </div>

          {/* Left vertical navigation */}
          <div className="fixed left-4 top-1/2 transform -translate-y-1/2 flex flex-col items-center bg-white/90 p-3 rounded-lg shadow-lg backdrop-blur-sm space-y-3">
            <button
              className="p-3 bg-gray-900 text-white rounded-md disabled:opacity-50 hover:bg-gray-800 transition-colors"
              disabled={currentPage <= 0}
              onClick={() => flipBookRef.current?.pageFlip().flipPrev()}
              title="Previous page"
            >
              <svg
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M15 19l-7-7 7-7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                />
              </svg>
            </button>

            <div className="text-center py-2">
              <p className="font-medium text-sm whitespace-nowrap">
                {currentPage + 1} / {totalCount}
              </p>
            </div>

            <button
              className="p-3 bg-gray-200 hover:bg-gray-300 rounded-md transition-colors"
              onClick={() => setShowThumbnails(!showThumbnails)}
              title="Toggle thumbnails"
            >
              <svg
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M4 6h16M4 12h16m-7 6h7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                />
              </svg>
            </button>

            <button
              className="p-3 bg-gray-900 text-white rounded-md disabled:opacity-50 hover:bg-gray-800 transition-colors"
              disabled={currentPage >= totalCount}
              onClick={() => flipBookRef.current?.pageFlip().flipNext()}
              title="Next page"
            >
              <svg
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M9 5l7 7-7 7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                />
              </svg>
            </button>
          </div>

          {/* Thumbnails Panel */}
          {showThumbnails && (
            <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 bg-white/95 p-3 rounded-lg shadow-lg max-w-[90%] backdrop-blur-sm overflow-x-auto">
              <div className="flex space-x-2 min-w-max">
                {[...Array(totalCount)].map((_, index) => (
                  <div
                    className={`cursor-pointer border-2 ${
                      currentPage === index
                        ? "border-blue-500"
                        : "border-gray-200"
                    } hover:border-blue-300 transition-colors`}
                    key={index}
                    onClick={() => goToPage(index)}
                  >
                    <div className="w-16 h-24 bg-gray-100 flex items-center justify-center">
                      {editionPages?.length > index ? (
                        <Image
                          alt={`Thumbnail ${index}`}
                          className="w-full h-full object-cover"
                          height={150}
                          src={editionPages[index]?.pageUrl}
                          width={100}
                        />
                      ) : (
                        <div className="min-h-full min-w-full bg-gray-400"></div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </>
  );
}
