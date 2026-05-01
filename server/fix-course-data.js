import mongoose from "mongoose";
import dotenv from "dotenv";
import { Course } from "./models/course.model.js";

dotenv.config({});

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected");
  } catch (error) {
    console.error("MongoDB connection failed:", error);
    process.exit(1);
  }
};

const fixCourseData = async () => {
  try {
    await connectDB();
    
    // Find courses with invalid courseLevel values
    const courses = await Course.find({
      $or: [
        { courseLevel: "" },
        { courseLevel: null },
        { courseLevel: { $nin: ["Beginner", "Medium", "Advance"] } }
      ]
    });

    console.log(`Found ${courses.length} courses with invalid courseLevel values`);

    if (courses.length > 0) {
      // Update all invalid courseLevel values to "Beginner"
      const result = await Course.updateMany(
        {
          $or: [
            { courseLevel: "" },
            { courseLevel: null },
            { courseLevel: { $nin: ["Beginner", "Medium", "Advance"] } }
          ]
        },
        { $set: { courseLevel: "Beginner" } }
      );

      console.log(`Updated ${result.modifiedCount} courses with default courseLevel: "Beginner"`);
      
      // List the updated courses
      courses.forEach(course => {
        console.log(`- Course ID: ${course._id}, Title: "${course.courseTitle}", Old courseLevel: "${course.courseLevel || 'null/empty'}"`);
      });
    }

    console.log("✅ Course data fix completed");
    process.exit(0);
  } catch (error) {
    console.error("Error fixing course data:", error);
    process.exit(1);
  }
};

fixCourseData();
