import React from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { Star, Clock, User } from "lucide-react";
import PropTypes from "prop-types";

const SearchResult = ({ course, viewMode = "list" }) => {
  const user = course.creator;

  // Calculate rating display
  const rating = course.rating || 4.5;
  const ratingCount = course.ratingCount || 128;

  // Grid View
  if (viewMode === "grid") {
    return (
      <Card className="group hover:shadow-2xl transition-all duration-300 overflow-hidden border-2 border-primary/20 shadow-xl bg-white/90 dark:bg-card/90 backdrop-blur-xl hover:border-primary/50 hover:-translate-y-2">
        <div className="relative overflow-hidden">
          <img
            src={course.courseThumbnail || `https://ui-avatars.com/api/?name=${course.courseTitle}&size=300&background=8b5cf6&color=fff`}
            alt={course.courseTitle}
            className="w-full h-40 sm:h-48 object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          <div className="absolute top-2 sm:top-3 left-2 sm:left-3">
            <Badge className="bg-gradient-to-r from-primary to-secondary text-white px-3 py-1.5 text-xs font-semibold shadow-lg">
              {course.courseLevel}
            </Badge>
          </div>
        </div>
        
        <CardContent className="p-4 sm:p-5 bg-gradient-to-br from-white to-primary/5 dark:from-card dark:to-primary/5">
          <div className="space-y-3 sm:space-y-4">
            {/* Course Title */}
            <Link to={`/course-detail/${course._id}`}>
              <h3 className="font-bold text-base sm:text-lg bg-gradient-to-r from-gray-900 to-gray-700 dark:from-foreground dark:to-foreground/80 bg-clip-text text-transparent group-hover:from-primary group-hover:to-secondary transition-all line-clamp-2 leading-tight">
                {course.courseTitle}
              </h3>
            </Link>
            
            {/* Subtitle */}
            <p className="text-muted-foreground text-sm line-clamp-2 leading-relaxed">
              {course.subTitle}
            </p>
            
            {/* Creator Name */}
            <div className="flex items-center gap-2 text-sm bg-primary/5 dark:bg-primary/10 rounded-lg px-3 py-2">
              <div className="p-1.5 rounded-full bg-gradient-to-r from-primary to-secondary">
                <User className="w-3 h-3 text-white" />
              </div>
              <span className="font-semibold text-foreground truncate">{user?.name || "Unknown Instructor"}</span>
            </div>
            
            {/* Course Stats */}
            <div className="flex items-center justify-between text-xs sm:text-sm text-muted-foreground pt-2 border-t-2 border-primary/10">
              <div className="flex items-center gap-1.5 bg-yellow-50 dark:bg-yellow-900/20 px-2 py-1 rounded-lg">
                <Star className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-500 fill-current" />
                <span className="font-bold text-yellow-700 dark:text-yellow-400">{rating}</span>
                <span className="hidden sm:inline text-yellow-600 dark:text-yellow-500">({ratingCount})</span>
              </div>
              <div className="flex items-center gap-1.5 bg-blue-50 dark:bg-blue-900/20 px-2 py-1 rounded-lg">
                <Clock className="w-3 h-3 sm:w-4 sm:h-4 text-blue-500" />
                <span className="font-medium text-blue-700 dark:text-blue-400">{course.duration || '2h 30m'}</span>
              </div>
            </div>
            
            {/* Action Button */}
            <Button
              asChild
              className="w-full bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white font-semibold py-2.5 sm:py-3 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-xl text-sm sm:text-base"
            >
              <Link to={`/course-detail/${course._id}`}>
                Start Learning →
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  // List View
  return (
    <Card className="group hover:shadow-2xl transition-all duration-300 border-2 border-primary/20 shadow-xl bg-white/90 dark:bg-card/90 backdrop-blur-xl hover:border-primary/50 hover:-translate-y-1">
      <CardContent className="p-4 sm:p-6 bg-gradient-to-r from-white to-primary/5 dark:from-card dark:to-primary/5">
        <div className="flex flex-col lg:flex-row gap-4 sm:gap-6">
          {/* Course Image */}
          <div className="relative flex-shrink-0 overflow-hidden rounded-xl">
            <img
              src={course.courseThumbnail || `https://ui-avatars.com/api/?name=${course.courseTitle}&size=300&background=8b5cf6&color=fff`}
              alt={course.courseTitle}
              className="w-full lg:w-64 h-32 sm:h-40 lg:h-40 object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="absolute top-2 sm:top-3 left-2 sm:left-3">
              <Badge className="bg-gradient-to-r from-primary to-secondary text-white px-3 py-1.5 text-xs font-semibold shadow-lg">
                {course.courseLevel}
              </Badge>
            </div>
          </div>
          
          {/* Course Content */}
          <div className="flex-1 space-y-3 sm:space-y-4">
            {/* Header */}
            <div className="space-y-1 sm:space-y-2">
              <Link to={`/course-detail/${course._id}`}>
                <h3 className="font-bold text-lg sm:text-xl bg-gradient-to-r from-gray-900 to-gray-700 dark:from-foreground dark:to-foreground/80 bg-clip-text text-transparent group-hover:from-primary group-hover:to-secondary transition-all leading-tight">
                  {course.courseTitle}
                </h3>
              </Link>
              <p className="text-muted-foreground line-clamp-2 leading-relaxed text-sm sm:text-base">
                {course.subTitle}
              </p>
            </div>
            
            {/* Creator Name */}
            <div className="flex items-center gap-2 text-sm bg-primary/5 dark:bg-primary/10 rounded-lg px-3 py-2 w-fit">
              <div className="p-1.5 rounded-full bg-gradient-to-r from-primary to-secondary">
                <User className="w-3 h-3 text-white" />
              </div>
              <span className="font-semibold text-foreground">{user?.name || "Unknown Instructor"}</span>
            </div>
            
            {/* Course Stats */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 lg:gap-6 text-sm pt-2 border-t-2 border-primary/10">
              <div className="flex items-center gap-1.5 bg-yellow-50 dark:bg-yellow-900/20 px-3 py-1.5 rounded-lg">
                <Star className="w-4 h-4 text-yellow-500 fill-current" />
                <span className="font-bold text-yellow-700 dark:text-yellow-400">{rating}</span>
                <span className="text-yellow-600 dark:text-yellow-500">({ratingCount} reviews)</span>
              </div>
              <div className="flex items-center gap-1.5 bg-blue-50 dark:bg-blue-900/20 px-3 py-1.5 rounded-lg">
                <Clock className="w-4 h-4 text-blue-500" />
                <span className="font-medium text-blue-700 dark:text-blue-400">{course.duration || '2h 30m'}</span>
              </div>
            </div>
          </div>
          
          {/* Action Button */}
          <div className="flex flex-col items-start lg:items-end justify-center">
            <Button
              asChild
              className="bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white font-semibold py-3 sm:py-4 px-6 sm:px-8 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-xl text-sm sm:text-base"
            >
              <Link to={`/course-detail/${course._id}`}>
                Start Learning →
              </Link>
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

SearchResult.propTypes = {
  course: PropTypes.shape({
    _id: PropTypes.string.isRequired,
    courseTitle: PropTypes.string,
    subTitle: PropTypes.string,
    courseThumbnail: PropTypes.string,
    courseLevel: PropTypes.string,
    rating: PropTypes.number,
    ratingCount: PropTypes.number,
    duration: PropTypes.string,
    creator: PropTypes.shape({
      _id: PropTypes.string,
      name: PropTypes.string,
      email: PropTypes.string,
      role: PropTypes.string,
      photoUrl: PropTypes.string,
    }),
  }).isRequired,
  viewMode: PropTypes.oneOf(["list", "grid"]),
};

export default SearchResult;
