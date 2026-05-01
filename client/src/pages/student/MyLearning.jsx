import React from "react";
import Course from "./Course";
import { useLoadUserQuery } from "@/features/api/authApi";
import { useCourseStats } from "./CourseStatsCalculator";
import { BookOpen, TrendingUp, Award, Clock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const MyLearning = () => {
  const { data, isLoading } = useLoadUserQuery();
  const myLearning = data?.user.enrolledCourses || [];

  // Get dynamic stats
  const courseStats = useCourseStats(myLearning);

  const stats = [
    { icon: BookOpen, label: "Total Courses", value: courseStats.totalCourses, color: "from-blue-500 to-cyan-500" },
    { icon: TrendingUp, label: "In Progress", value: courseStats.inProgressCount, color: "from-purple-500 to-pink-500" },
    { icon: Award, label: "Completed", value: courseStats.completedCount, color: "from-green-500 to-emerald-500" },
    { icon: Clock, label: "Total Hours", value: `${courseStats.totalHours}h`, color: "from-orange-500 to-red-500" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header Section */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-3 bg-gradient-to-br from-primary to-secondary rounded-2xl shadow-lg">
              <BookOpen className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-primary via-purple-600 to-secondary bg-clip-text text-transparent">
                My Learning Journey
              </h1>
              <p className="text-muted-foreground mt-1">Track your progress and continue learning</p>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card 
                key={index} 
                className="border-none shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden group"
              >
                <CardContent className="p-6 relative">
                  {/* Animated background gradient */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
                  
                  <div className="flex items-center justify-between relative z-10">
                    <div>
                      <p className="text-sm text-muted-foreground font-medium mb-1">{stat.label}</p>
                      <p className="text-3xl font-bold bg-gradient-to-br from-foreground to-foreground/70 bg-clip-text">
                        {courseStats.isLoading ? (
                          <span className="inline-block w-16 h-8 bg-gray-200 dark:bg-gray-700 animate-pulse rounded" />
                        ) : (
                          stat.value
                        )}
                      </p>
                    </div>
                    <div className={`p-3 bg-gradient-to-br ${stat.color} rounded-xl shadow-md group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Main Content */}
        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl shadow-xl p-6 sm:p-8">
          {isLoading ? (
            <MyLearningSkeleton />
          ) : myLearning.length === 0 ? (
            <div className="text-center py-20">
              <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full mb-6">
                <BookOpen className="w-12 h-12 text-primary" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Start Your Learning Journey</h3>
              <p className="text-muted-foreground text-lg mb-6 max-w-md mx-auto">
                You haven't enrolled in any courses yet. Explore our course catalog and begin your path to success!
              </p>
              <a
                href="/courses"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary to-secondary text-white font-semibold rounded-full hover:shadow-lg transition-all duration-300 hover:scale-105"
              >
                <BookOpen className="w-5 h-5" />
                Browse Courses
              </a>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold">Your Courses</h2>
                  <p className="text-muted-foreground mt-1">
                    {myLearning.length} {myLearning.length === 1 ? "course" : "courses"} in progress
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {myLearning.map((course, index) => (
                  <Course key={index} course={course} />
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default MyLearning;

// Skeleton loader
const MyLearningSkeleton = () => (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
    {[...Array(6)].map((_, index) => (
      <div key={index} className="bg-gray-200 dark:bg-gray-700 rounded-2xl h-64 animate-pulse" />
    ))}
  </div>
);
