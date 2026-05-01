import React, { useEffect } from "react";
import { Button } from "./ui/button";
import { useCreateCheckoutSessionMutation, useCreateRazorpayOrderMutation, useVerifyRazorpayPaymentMutation, useEnrollInCourseMutation, useGetExchangeRateQuery } from "@/features/api/purchaseApi";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

const BuyCourseButton = ({ courseId, coursePrice }) => {
  const navigate = useNavigate();
  const isPaidCourse = coursePrice > 0;
  
  // Fetch live exchange rate
  const { data: exchangeRateData } = useGetExchangeRateQuery();
  
  const [createCheckoutSession, { data: stripeData, isLoading: stripeLoading, isSuccess: stripeSuccess, isError: stripeError, error: stripeErrorMsg }] =
    useCreateCheckoutSessionMutation();
  
  const [createRazorpayOrder, { data: razorpayData, isLoading: razorpayLoading, isSuccess: razorpaySuccess, isError: razorpayError, error: razorpayErrorMsg }] =
    useCreateRazorpayOrderMutation();
  
  const [verifyRazorpayPayment] = useVerifyRazorpayPaymentMutation();
  
  const [enrollInCourse, { isLoading: enrollLoading, isSuccess: enrollSuccess, isError: enrollError, error: enrollErrorMsg }] =
    useEnrollInCourseMutation();

  const handleStripePayment = async () => {
    await createCheckoutSession(courseId);
  };

  const handleRazorpayPayment = async () => {
    try {
      await createRazorpayOrder(courseId);
    } catch (error) {
      console.error('Razorpay order error:', error);
      toast.error(error?.data?.message || "Failed to create Razorpay order");
    }
  };

  const handleFreeEnroll = async () => {
    await enrollInCourse({ courseId });
  };

  // Stripe redirect
  useEffect(() => {
    if (stripeSuccess) {
      if (stripeData?.url) {
        window.location.href = stripeData.url;
      } else {
        toast.error("Invalid response from server.");
      }
    }
    if (stripeError) {
      toast.error(stripeErrorMsg?.data?.message || "Failed to create checkout session");
    }
  }, [stripeData, stripeSuccess, stripeError, stripeErrorMsg]);

  // Razorpay payment
  useEffect(() => {
    if (razorpaySuccess && razorpayData) {
      const options = {
        key: razorpayData.keyId,
        amount: razorpayData.amount,
        currency: razorpayData.currency,
        name: "eLearning Platform",
        description: "Course Purchase",
        order_id: razorpayData.orderId,
        // Enable UPI, Cards, Netbanking, Wallets
        method: {
          upi: true,
          card: true,
          netbanking: true,
          wallet: true,
        },
        handler: async function (response) {
          try {
            const verifyResult = await verifyRazorpayPayment({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              courseId,
            }).unwrap();
            
            toast.success("Payment successful! Redirecting...");
            setTimeout(() => {
              navigate(`/course-progress/${courseId}`);
              window.location.reload();
            }, 1000);
          } catch (error) {
            toast.error(error?.data?.message || "Payment verification failed");
          }
        },
        prefill: {
          name: "",
          email: "",
          contact: "",
        },
        theme: {
          color: "#3399cc",
        },
        modal: {
          ondismiss: function() {
            toast.info("Payment cancelled");
          }
        }
      };

      const rzp = new window.Razorpay(options);
      rzp.on("payment.failed", function (response) {
        toast.error("Payment failed. Please try again.");
      });
      rzp.open();
    }
    if (razorpayError) {
      toast.error(razorpayErrorMsg?.data?.message || "Failed to create Razorpay order");
    }
  }, [razorpaySuccess, razorpayData, razorpayError, razorpayErrorMsg, courseId, verifyRazorpayPayment, navigate]);

  // Free enrollment
  useEffect(() => {
    if (enrollSuccess) {
      toast.success("Enrolled successfully! You can now access the course.");
      window.location.reload();
    }
    if (enrollError) {
      toast.error(enrollErrorMsg?.data?.message || "Failed to enroll in course");
    }
  }, [enrollSuccess, enrollError, enrollErrorMsg]);

  const isLoading = stripeLoading || razorpayLoading || enrollLoading;

  // Calculate INR price using live exchange rate
  const exchangeRate = exchangeRateData?.rate || 83; // Fallback to 83
  const inrPrice = coursePrice * exchangeRate;

  if (!isPaidCourse) {
    return (
      <Button
        disabled={isLoading}
        onClick={handleFreeEnroll}
        className="w-full"
        variant="outline"
      >
        {isLoading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Please wait
          </>
        ) : (
          "Enroll Free"
        )}
      </Button>
    );
  }

  return (
    <div className="w-full space-y-2">
      <Button
        disabled={isLoading}
        onClick={handleStripePayment}
        className="w-full"
      >
        {stripeLoading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Please wait
          </>
        ) : (
          `Pay with Stripe - $${coursePrice.toFixed(2)}`
        )}
      </Button>
      <Button
        disabled={isLoading}
        onClick={handleRazorpayPayment}
        className="w-full"
        variant="secondary"
      >
        {razorpayLoading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Please wait
          </>
        ) : (
          `Pay with Razorpay - ₹${inrPrice.toFixed(2)}`
        )}
      </Button>
    </div>
  );
};

export default BuyCourseButton;
