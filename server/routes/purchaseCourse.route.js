import express from "express";
import isAuthenticated from "../middlewares/isAuthenticated.js";
import {
  enrollInCourse,
  getAllPurchasedCourse,
  getCourseDetailWithPurchaseStatus,
  createCheckoutSession,
  createRazorpayOrder,
  verifyRazorpayPayment,
} from "../controllers/coursePurchase.controller.js";
import { getUSDtoINRRate } from "../utils/currency.js";

const router = express.Router();

// ✅ Get live exchange rate
router.get("/exchange-rate", async (req, res) => {
  try {
    const rate = await getUSDtoINRRate();
    res.json({
      success: true,
      rate,
      from: "USD",
      to: "INR",
      timestamp: Date.now(),
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch exchange rate",
      error: error.message,
    });
  }
});

// ✅ Debug endpoint to check Razorpay configuration
router.get("/razorpay/status", (req, res) => {
  const isConfigured = !!(process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET);
  res.json({
    razorpayConfigured: isConfigured,
    keyIdSet: !!process.env.RAZORPAY_KEY_ID,
    keySecretSet: !!process.env.RAZORPAY_KEY_SECRET,
    keyIdPrefix: process.env.RAZORPAY_KEY_ID ? process.env.RAZORPAY_KEY_ID.substring(0, 8) + '...' : 'Not set',
  });
});

// ✅ Create Stripe Checkout Session (for paid courses)
router.post("/checkout/create-checkout-session", isAuthenticated, createCheckoutSession);

// ✅ Create Razorpay Order (for paid courses)
router.post("/razorpay/create-order", isAuthenticated, createRazorpayOrder);

// ✅ Verify Razorpay Payment
router.post("/razorpay/verify-payment", isAuthenticated, verifyRazorpayPayment);

// ✅ Free enrollment — no payment needed
router.post("/enroll", isAuthenticated, enrollInCourse);

// ✅ Get course details along with user's enrollment status
router.get("/course/:courseId/detail-with-status", isAuthenticated, getCourseDetailWithPurchaseStatus);

// ✅ Get all enrolled (purchased) courses for a user
router.get("/", isAuthenticated, getAllPurchasedCourse);

export default router;
