import { Course } from "../models/course.model.js";
import { CoursePurchase } from "../models/coursePurchase.model.js";
import { Lecture } from "../models/lecture.model.js";
import { User } from "../models/user.model.js";
import Stripe from "stripe";
import Razorpay from "razorpay";
import crypto from "crypto";
import { convertUSDtoINR } from "../utils/currency.js";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

// Initialize Razorpay only if keys are available
let razorpay = null;
if (process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET) {
  razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET,
  });
}

// ✅ Create Stripe Checkout Session
export const createCheckoutSession = async (req, res) => {
  try {
    const userId = req.id;
    const { courseId } = req.body;

    if (!courseId) {
      return res.status(400).json({ success: false, message: "Course ID is required." });
    }

    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ success: false, message: "Course not found!" });
    }

    // Check if user already purchased
    const alreadyPurchased = await CoursePurchase.findOne({ userId, courseId, status: "completed" });
    if (alreadyPurchased) {
      return res.status(400).json({ success: false, message: "You already purchased this course." });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found!" });
    }

    // Price in cents (Stripe requires cents)
    const amount = Math.round(course.coursePrice * 100);

    // Create Stripe Checkout Session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: course.courseTitle,
              description: course.description,
              images: [course.courseThumbnail || ""],
            },
            unit_amount: amount,
          },
          quantity: 1,
        },
      ],
      mode: "payment",
      success_url: `${process.env.CLIENT_URL}/course/${courseId}?success=true`,
      cancel_url: `${process.env.CLIENT_URL}/course-detail/${courseId}`,
      metadata: {
        courseId: courseId.toString(),
        userId: userId.toString(),
      },
      customer_email: user.email,
    });

    // Create pending purchase record
    await CoursePurchase.create({
      userId,
      courseId,
      amount: course.coursePrice,
      status: "pending",
      stripeSessionId: session.id,
    });

    return res.status(200).json({
      success: true,
      url: session.url,
    });
  } catch (error) {
    console.error("Checkout error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to create checkout session",
      error: error.message,
    });
  }
};

// ✅ Enroll in course (Free courses)
export const enrollInCourse = async (req, res) => {
  try {
    const userId = req.id;
    const { courseId } = req.body;

    if (!courseId) {
      return res.status(400).json({ message: "Course ID is required." });
    }

    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ message: "Course not found!" });
    }

    // Check if already enrolled
    const isAlreadyEnrolled = course.enrolledStudents.includes(userId);
    if (isAlreadyEnrolled) {
      return res.status(400).json({ message: "You are already enrolled in this course." });
    }

    // For free courses, create purchase record with amount 0
    await CoursePurchase.create({
      userId,
      courseId,
      amount: 0,
      status: "completed",
      paymentId: "free",
    });

    // ✅ Add user to course
    course.enrolledStudents.push(userId);
    await course.save();

    // ✅ Add course to user
    await User.findByIdAndUpdate(
      userId,
      { $addToSet: { enrolledCourses: course._id } },
      { new: true }
    );

    // ✅ Mark lectures as free preview
    if (course.lectures?.length > 0) {
      await Lecture.updateMany(
        { _id: { $in: course.lectures } },
        { $set: { isPreviewFree: true } }
      );
    }

    return res.status(200).json({
      success: true,
      message: "Enrolled successfully!",
      redirectUrl: `/course-progress/${courseId}`,
    });
  } catch (error) {
    console.error("Enrollment Error:", error);
    return res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// ✅ Get single course detail with enrollment status
export const getCourseDetailWithPurchaseStatus = async (req, res) => {
  try {
    const { courseId } = req.params;
    const userId = req.id;

    if (!courseId) {
      return res.status(400).json({ message: "Course ID is required." });
    }

    const course = await Course.findById(courseId)
      .populate("creator")
      .populate("lectures");

    if (!course) {
      return res.status(404).json({ message: "Course not found!" });
    }

    const purchased = await CoursePurchase.findOne({ 
      userId, 
      courseId, 
      status: "completed" 
    });

    return res.status(200).json({
      course,
      purchased: !!purchased,
    });
  } catch (error) {
    console.error("Get course detail error:", error.message);
    return res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// ✅ Get all purchased courses for a user
export const getAllPurchasedCourse = async (req, res) => {
  try {
    const userId = req.id;

    const purchasedCourses = await CoursePurchase.find({
      userId,
      status: "completed",
    }).populate({
      path: "courseId",
      populate: { path: "creator", select: "name photoUrl" }
    });

    return res.status(200).json({
      success: true,
      purchasedCourses: purchasedCourses.map(pc => ({
        ...pc.toObject(),
        course: pc.courseId
      })),
    });
  } catch (error) {
    console.error("Get all purchases error:", error.message);
    return res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// ✅ Create Razorpay Order
export const createRazorpayOrder = async (req, res) => {
  try {
    console.log('📝 Razorpay Order Request Received');
    console.log('User ID:', req.id);
    console.log('Request Body:', req.body);
    console.log('Razorpay Configured:', !!razorpay);
    
    // Check if Razorpay is configured
    if (!razorpay) {
      console.error('❌ Razorpay not configured');
      return res.status(500).json({ 
        success: false, 
        message: "Razorpay is not configured. Please add RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET to .env file" 
      });
    }

    const userId = req.id;
    const { courseId } = req.body;

    console.log('Extracted courseId:', courseId);

    if (!courseId) {
      console.error('❌ Course ID missing');
      return res.status(400).json({ success: false, message: "Course ID is required." });
    }

    console.log('🔍 Finding course...');
    const course = await Course.findById(courseId);
    if (!course) {
      console.error('❌ Course not found:', courseId);
      return res.status(404).json({ success: false, message: "Course not found!" });
    }
    console.log('✅ Course found:', course.courseTitle);

    console.log('🔍 Checking if already purchased...');
    const alreadyPurchased = await CoursePurchase.findOne({ userId, courseId, status: "completed" });
    if (alreadyPurchased) {
      console.log('⚠️ Already purchased');
      return res.status(400).json({ success: false, message: "You already purchased this course." });
    }

    console.log('🔍 Finding user...');
    const user = await User.findById(userId);
    if (!user) {
      console.error('❌ User not found:', userId);
      return res.status(404).json({ success: false, message: "User not found!" });
    }
    console.log('✅ User found:', user.name);

    // Convert USD to INR using live exchange rate
    const inrPrice = await convertUSDtoINR(course.coursePrice);
    console.log('💱 Currency Conversion:', course.coursePrice, 'USD =', inrPrice, 'INR');
    
    // Amount in paise (Razorpay requires paise for INR)
    const amount = Math.round(inrPrice * 100);
    console.log('💰 Amount:', amount, 'paise (', inrPrice, 'INR)');

    // Generate short receipt ID (max 40 chars for Razorpay)
    const timestamp = Date.now().toString().slice(-8); // Last 8 digits
    const courseIdShort = courseId.toString().slice(-8); // Last 8 chars
    const receipt = `rcpt_${courseIdShort}_${timestamp}`; // Total ~25 chars

    const options = {
      amount,
      currency: "INR",
      receipt,
      notes: {
        courseId: courseId.toString(),
        userId: userId.toString(),
        courseName: course.courseTitle,
      },
    };

    console.log('📤 Creating Razorpay order with options:', options);
    const order = await razorpay.orders.create(options);
    console.log('✅ Razorpay order created:', order.id);

    console.log('💾 Saving purchase record...');
    // Create pending purchase record
    await CoursePurchase.create({
      userId,
      courseId,
      amount: inrPrice, // Store INR amount
      status: "pending",
      razorpayOrderId: order.id,
    });
    console.log('✅ Purchase record saved');

    const response = {
      success: true,
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      keyId: process.env.RAZORPAY_KEY_ID,
    };
    console.log('✅ Sending response:', response);

    return res.status(200).json(response);
  } catch (error) {
    console.error('❌ Razorpay order error:', error);
    console.error('Error stack:', error.stack);
    return res.status(500).json({
      success: false,
      message: "Failed to create Razorpay order",
      error: error.message,
    });
  }
};

// ✅ Verify Razorpay Payment
export const verifyRazorpayPayment = async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, courseId } = req.body;
    const userId = req.id;

    // Verify signature
    const body = razorpay_order_id + "|" + razorpay_payment_id;
    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(body.toString())
      .digest("hex");

    if (expectedSignature !== razorpay_signature) {
      return res.status(400).json({ success: false, message: "Invalid payment signature" });
    }

    // Update purchase record
    const purchase = await CoursePurchase.findOneAndUpdate(
      { userId, courseId, razorpayOrderId: razorpay_order_id },
      { 
        status: "completed", 
        paymentId: razorpay_payment_id,
        razorpaySignature: razorpay_signature 
      },
      { new: true }
    );

    if (!purchase) {
      return res.status(404).json({ success: false, message: "Purchase record not found" });
    }

    // Add user to course
    const course = await Course.findById(courseId);
    if (!course.enrolledStudents.includes(userId)) {
      course.enrolledStudents.push(userId);
      await course.save();
    }

    // Add course to user
    await User.findByIdAndUpdate(
      userId,
      { $addToSet: { enrolledCourses: courseId } },
      { new: true }
    );

    // Mark lectures as accessible
    if (course.lectures?.length > 0) {
      await Lecture.updateMany(
        { _id: { $in: course.lectures } },
        { $set: { isPreviewFree: true } }
      );
    }

    return res.status(200).json({
      success: true,
      message: "Payment verified successfully",
      redirectUrl: `/course-progress/${courseId}`,
    });
  } catch (error) {
    console.error("Payment verification error:", error);
    return res.status(500).json({
      success: false,
      message: "Payment verification failed",
      error: error.message,
    });
  }
};
