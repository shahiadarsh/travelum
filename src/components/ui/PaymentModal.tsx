"use client";

import { Check, Loader2, X } from "lucide-react";
import type React from "react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { cormorant } from "@/app/fonts";
import axiosInstance from "@/config/axios";
import userAxiosInstance from "@/config/userAxios";

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  editionTitle: string;
  editionPrice: number;
  editionId?: string;
  magazineSlug?: string;
  magazineId?: string;
  showSinglePurchase?: boolean;
}

declare global {
  interface Window {
    Razorpay: any;
  }
}

const PaymentModal: React.FC<PaymentModalProps> = ({
  isOpen,
  onClose,
  magazineId,
  showSinglePurchase = true,
}) => {
  const [loading, setLoading] = useState(false);
  const [plansLoading, setPlansLoading] = useState(true);
  const [subscriptionPlans, setSubscriptionPlans] = useState<any[]>([]);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<any>(null);

  useEffect(() => {
    if (isOpen) {
      setPlansLoading(true);
      setShowConfirmation(false);
      setSelectedPlan(null);
      axiosInstance
        .get("/public/subscription-plans/")
        .then(({ data }) => {
          setSubscriptionPlans(data.data || []);
        })
        .catch(console.error)
        .finally(() => {
          setPlansLoading(false);
        });
    } else {
      setPlansLoading(true);
      setShowConfirmation(false);
      setSelectedPlan(null);
    }
  }, [isOpen]);

  const handleSubscriptionPayment = async (planId: string) => {
    if (loading) return;

    // Check if Razorpay is available
    if (!window.Razorpay) {
      toast.error("Payment system is loading. Please try again in a moment.");
      return;
    }

    setLoading(true);

    try {
      // Create subscription order
      const orderData = {
        amount: selectedPlan.price,
        planId: planId,
        period: selectedPlan.period,
        planName: selectedPlan.name,
        magazineId: magazineId,
      };
      const orderResponse = await userAxiosInstance.post(
        "/user/payment/create-subscription-order",
        orderData
      );

      const responseData = orderResponse.data.data;
      const orderId = responseData.orderId;

      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: selectedPlan.price * 100,
        currency: "INR",
        name: "Travelum",
        description: `${selectedPlan.name} - ${selectedPlan.period} Subscription`,
        order_id: orderId,
        method: {
          upi: true,
          card: true,
          netbanking: true,
          wallet: true,
        },
        handler: async (response: any) => {
          try {
            // Verify subscription payment
            const verificationData = {
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            };
            await userAxiosInstance.post(
              "/user/payment/verify-subscription",
              verificationData
            );

            toast.success(
              "Payment successful! You now have access to the content."
            );
            setShowConfirmation(false);
            setSelectedPlan(null);
            setLoading(false);
            onClose();
            if (typeof window !== "undefined") {
              window.location.reload();
            }
          } catch (error: any) {
            console.error("Payment verification error:", error);
            toast.error(
              error.response?.data?.message ||
                "Payment verification failed. Please contact support."
            );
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

  if (!isOpen) return null;

  if (plansLoading) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-md p-8 flex flex-col items-center">
          <Loader2 className="animate-spin text-[#D6986A]" size={"3rem"} />
          <p className="text-gray-600">Loading payment options...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Main Payment Modal */}
      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div
            className={`bg-white rounded-md w-full max-h-[90vh] overflow-y-auto ${
              subscriptionPlans.length + (showSinglePurchase ? 1 : 0) >= 3
                ? "max-w-6xl"
                : "max-w-4xl"
            } mx-4`}
          >
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="font-cormorant text-3xl font-semibold">
                  Choose Your Subscription Plan
                </h2>
                <button
                  className="text-gray-500 hover:text-gray-700"
                  onClick={onClose}
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div
                className={`grid grid-cols-1 md:grid-cols-2 gap-12 max-w-none`}
              >
                {/* Subscription Plans */}
                {subscriptionPlans.map((plan) => (
                  <div
                    className={`border-2 border-orange-200 rounded bg-orange-50/30 flex flex-col justify-between h-full p-6 relative hover:border-orange-300 transition-colors`}
                    key={plan._id}
                  >
                    <div>
                      <div className="text-center mb-6">
                        <h3 className="text-2xl font-cormorant font-semibold mb-2">
                          {plan.name}
                        </h3>
                        <p className="text-gray-600 mb-4">{plan.description}</p>
                        <div className=" text-[#D6986A] mb-2">
                          <span className="text-3xl font-semibold">
                            ₹{plan.price.toLocaleString("en-IN")}{" "}
                          </span>
                          <span className="text-[#D6986A] font-semibold">
                            / {plan.period.replace("ly", "")}{" "}
                          </span>
                        </div>
                      </div>

                      <div className="space-y-3 mb-6">
                        <div className="flex items-center gap-3">
                          <Check className="w-5 h-5 text-green-500" />
                          <span className="text-sm">
                            Access to this magazine's editions
                          </span>
                        </div>
                        <div className="flex items-center gap-3">
                          <Check className="w-5 h-5 text-green-500" />
                          <span className="text-sm">
                            Access to all current editions
                          </span>
                        </div>
                        <div className="flex items-center gap-3">
                          <Check className="w-5 h-5 text-green-500" />
                          <span className="text-sm">Cancel anytime</span>
                        </div>
                      </div>
                    </div>

                    <button
                      className="w-full bg-[#D6986A] rounded text-white py-3 font-opensans uppercase font-medium hover:bg-[#c58a5f] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      disabled={loading}
                      onClick={() => {
                        setSelectedPlan(plan);
                        setShowConfirmation(true);
                      }}
                    >
                      Subscribe
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Confirmation Popup - Rendered outside Dialog */}
      {showConfirmation && selectedPlan && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[9999] pointer-events-auto"
          onClick={(e) => {
            // Only close if clicking the backdrop, not the modal content
            if (e.target === e.currentTarget && !loading) {
              setShowConfirmation(false);
              setSelectedPlan(null);
            }
          }}
        >
          <div
            className="bg-white rounded-md p-6 max-w-md w-full mx-4 pointer-events-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <h3
              className={`${cormorant.className} text-2xl font-semibold mb-4`}
            >
              Confirm Subscription
            </h3>
            <div className="mb-6">
              <div className="text-center p-4 bg-gray-50 rounded-md">
                <h4 className={`${cormorant.className} font-semibold text-xl`}>
                  {selectedPlan.name}
                </h4>
                <p className="text-gray-600 text-sm mt-1">
                  {selectedPlan.description}
                </p>
                <div className="text-2xl font-semibold text-[#D6986A] mt-3">
                  ₹{selectedPlan.price.toLocaleString("en-IN")}{" "}
                  <span className="text-sm font-medium">
                    / {selectedPlan.period.replace("ly", "")}{" "}
                  </span>
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  Billed {selectedPlan.period}
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <button
                className="flex-1 px-4 py-2 border border-gray-300 rounded hover:bg-gray-50 cursor-pointer"
                onClick={() => {
                  setShowConfirmation(false);
                  setSelectedPlan(null);
                }}
              >
                Cancel
              </button>
              <button
                className="flex-1 px-4 py-2 bg-[#D6986A] text-white rounded hover:bg-[#c58a5f] disabled:opacity-50 cursor-pointer"
                disabled={loading}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();

                  handleSubscriptionPayment(selectedPlan._id).catch((error) => {
                    console.error("Error in payment handler:", error);
                    toast.error("Payment failed to start. Please try again.");
                    setLoading(false);
                  });
                }}
              >
                {loading ? "Processing..." : "Confirm & Pay"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default PaymentModal;
