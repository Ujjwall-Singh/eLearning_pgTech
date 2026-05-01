import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import React from "react";
import { Link } from "react-router-dom";
import { Clock, PlayCircle, Star, CheckCircle } from "lucide-react";
import { useGetCourseProgressQuery } from "@/features/api/courseProgressApi";

const Course = ({ course }) => {
  const { data: progressData } = useGetCourseProgressQuery(course._id);
  
  // Calculate progress percentage
  const totalLectures = course.lectures?.length || 0;
  const completedLectures = progressData?.data?.progress?.filter(p => p.viewed)?.length || 0;
  const progress = totalLectures > 0 ? Math.round((completedLectures / totalLectures) * 100) : 0;
  const isCompleted = progressData?.data?.completed || false;

  return (
    <Link to={`/course-detail/${course._id}`} className="block group">
      <Card className="overflow-hidden rounded-2xl border-none shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 bg-white dark:bg-gray-800 relative">
        {/* Shimmer effect on hover */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 pointer-events-none" />
        
        <div className="relative overflow-hidden">
          <img
            src={course.courseThumbnail || "https://via.placeholder.com/300x160"}
            alt="Course Thumbnail"
            className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          {/* Course Level Badge */}
          <div className="absolute top-3 right-3">
            <Badge className="bg-white/90 text-gray-900 backdrop-blur-sm border-none shadow-md font-semibold">
              {course.courseLevel || "Beginner"}
            </Badge>
          </div>

          {/* Completed Badge */}
          {isCompleted && (
            <div className="absolute top-3 left-3 animate-in fade-in slide-in-from-left-5 duration-500">
              <Badge className="bg-green-500 text-white border-none shadow-lg flex items-center gap-1.5 px-3 py-1">
                <CheckCircle className="w-4 h-4" />
                <span className="font-semibold">Completed</span>
              </Badge>
            </div>
          )}
          
          {/* Continue Learning Button */}
          <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
            <div className="flex items-center justify-between bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm rounded-lg px-4 py-2 shadow-lg">
              <div className="flex items-center gap-2 text-gray-900 dark:text-white">
                <PlayCircle className="w-5 h-5" />
                <span className="text-sm font-semibold">
                  {progress === 100 ? "Review Course" : progress > 0 ? "Continue Learning" : "Start Learning"}
                </span>
              </div>
              <span className={`text-xs font-bold ${
                progress === 100 ? "text-green-500" : "text-primary"
              }`}>
                {progress}%
              </span>
            </div>
          </div>
        </div>

        <CardContent className="p-5 space-y-4">
          <div>
            <h3 className="text-lg font-bold text-foreground line-clamp-2 group-hover:text-primary transition-colors">
              {course.courseTitle}
            </h3>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Avatar className="h-8 w-8 ring-2 ring-primary/20">
                <AvatarImage
                  src={course.creator?.photoUrl || "https://github.com/shadcn.png"}
                  alt={course.creator?.name || "Creator"}
                />
                <AvatarFallback className="bg-gradient-to-br from-primary to-secondary text-white text-xs">
                  {course.creator?.name?.[0] || "C"}
                </AvatarFallback>
              </Avatar>
              <span className="text-sm text-muted-foreground font-medium">
                {course.creator?.name || "Unknown"}
              </span>
            </div>
          </div>

          {/* Dynamic Progress Section */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground font-medium">
                {completedLectures} of {totalLectures} completed
              </span>
              <span className={`font-bold ${
                progress === 100 ? "text-green-500" : 
                progress > 0 ? "text-primary" : "text-gray-400"
              }`}>
                {progress}%
              </span>
            </div>
            <div className="relative">
              <Progress 
                value={progress} 
                className={`h-2.5 ${
                  progress === 100 ? "[&>div]:bg-green-500" : ""
                }`} 
              />
              {progress > 0 && progress < 100 && (
                <div className="absolute -top-1 left-0 w-full flex justify-center">
                  <div 
                    className="h-4 w-4 bg-primary rounded-full shadow-lg animate-pulse"
                    style={{ marginLeft: `${progress}%`, transform: 'translateX(-50%)' }}
                  />
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-1 text-yellow-500">
              <Star className="w-4 h-4 fill-current" />
              <span className="text-sm font-semibold">{course.rating || "4.5"}</span>
            </div>
            <div className="flex items-center gap-1 text-muted-foreground">
              <Clock className="w-4 h-4" />
              <span className="text-sm">{totalLectures} lectures</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
};

export default Course;
