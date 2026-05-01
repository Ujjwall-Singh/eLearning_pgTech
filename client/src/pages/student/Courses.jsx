
import React from "react";
import Course from "./Course";
import { useGetPublishedCourseQuery } from "@/features/api/courseApi";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { BookOpen, TrendingUp, Star, Users, ArrowRight } from "lucide-react";

const Courses = () => {
  const { data, isLoading, isError } = useGetPublishedCourseQuery();
  const navigate = useNavigate();

  if (isError)
    return (
      <div className="bg-muted/50 dark:bg-muted py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-destructive text-lg mb-4 font-semibold">
            Something went wrong while fetching courses.
          </h1>
          <p className="text-muted-foreground">Please try again later.</p>
        </div>
      </div>
    );

  return (
    <div className="bg-gradient-to-br from-blue-200 via-orange-200 to-purple-200 dark:from-background dark:via-background dark:to-background py-24 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-[700px] h-[700px] bg-primary/30 rounded-full blur-3xl animate-pulse-soft"></div>
        <div className="absolute -bottom-40 -left-40 w-[700px] h-[700px] bg-secondary/30 rounded-full blur-3xl animate-pulse-soft"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-purple-400/20 rounded-full blur-3xl"></div>
        <div className="absolute top-20 left-20 w-[500px] h-[500px] bg-pink-400/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-[550px] h-[550px] bg-cyan-400/20 rounded-full blur-3xl"></div>
        <div className="absolute top-40 right-40 w-[450px] h-[450px] bg-green-400/15 rounded-full blur-3xl"></div>
        <div className="absolute bottom-40 left-40 w-[400px] h-[400px] bg-blue-400/20 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        {/* Header Section */}
        <motion.div
          className="text-center mb-20"
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="inline-flex items-center justify-center mb-6 gap-2 px-4 py-2 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-full border border-primary/30 backdrop-blur-sm"
          >
            <div className="p-2 rounded-lg bg-gradient-to-r from-primary to-secondary">
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            <span className="text-sm font-semibold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">FEATURED COURSES</span>
          </motion.div>

          <h2 className="font-display text-4xl md:text-5xl font-bold text-gray-900 dark:text-foreground mb-6">
            Explore Our<span className="block mt-2"><span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Professional Courses</span></span>
          </h2>

          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed font-light mb-8">
            Discover high-quality courses from industry experts. Start your learning journey today with our curated collection of in-demand courses.
          </p>
          
          {/* Stats */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="flex flex-wrap justify-center items-center gap-8 md:gap-12 pt-4"
          >
            <motion.div 
              whileHover={{ scale: 1.08, y: -8, rotateY: 5 }}
              transition={{ duration: 0.3, type: "spring", stiffness: 300 }}
              className="flex items-center gap-3 px-6 py-4 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-2xl border border-green-200/50 dark:border-green-700/50 shadow-lg hover:shadow-2xl hover:border-green-400 dark:hover:border-green-500 cursor-pointer group"
            >
              <div className="p-3 rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <div className="text-left">
                <div className="text-xs font-medium text-green-700 dark:text-green-400">Total Courses</div>
                <div className="text-xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">500+ Courses</div>
              </div>
            </motion.div>

            <div className="hidden md:block w-px h-16 bg-gradient-to-b from-transparent via-border to-transparent"></div>

            <motion.div 
              whileHover={{ scale: 1.08, y: -8, rotateY: 5 }}
              transition={{ duration: 0.3, type: "spring", stiffness: 300 }}
              className="flex items-center gap-3 px-6 py-4 bg-gradient-to-br from-yellow-50 to-amber-50 dark:from-yellow-900/20 dark:to-amber-900/20 rounded-2xl border border-yellow-200/50 dark:border-yellow-700/50 shadow-lg hover:shadow-2xl hover:border-yellow-400 dark:hover:border-yellow-500 cursor-pointer group"
            >
              <div className="p-3 rounded-xl bg-gradient-to-br from-yellow-500 to-amber-600 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                <Star className="w-6 h-6 text-white" />
              </div>
              <div className="text-left">
                <div className="text-xs font-medium text-yellow-700 dark:text-yellow-400">Rating</div>
                <div className="text-xl font-bold bg-gradient-to-r from-yellow-600 to-amber-600 bg-clip-text text-transparent">4.8/5 Stars</div>
              </div>
            </motion.div>

            <div className="hidden md:block w-px h-16 bg-gradient-to-b from-transparent via-border to-transparent"></div>

            <motion.div 
              whileHover={{ scale: 1.08, y: -8, rotateY: 5 }}
              transition={{ duration: 0.3, type: "spring", stiffness: 300 }}
              className="flex items-center gap-3 px-6 py-4 bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-2xl border border-blue-200/50 dark:border-blue-700/50 shadow-lg hover:shadow-2xl hover:border-blue-400 dark:hover:border-blue-500 cursor-pointer group"
            >
              <div className="p-3 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-600 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                <Users className="w-6 h-6 text-white" />
              </div>
              <div className="text-left">
                <div className="text-xs font-medium text-blue-700 dark:text-blue-400">Learners</div>
                <div className="text-xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">10K+ Students</div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Courses Grid */}
        <div className="relative">
          {/* Loading State */}
          {isLoading && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {Array.from({ length: 6 }).map((_, index) => (
                <motion.div
                  key={index}
                  className="flex-shrink-0"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <div className="bg-card rounded-2xl p-6 h-96 animate-pulse border border-border/50">
                    <div className="bg-muted rounded-xl h-40 mb-4 animate-shimmer"></div>
                    <div className="space-y-3">
                      <div className="bg-muted rounded h-4 w-3/4 animate-shimmer"></div>
                      <div className="bg-muted rounded h-3 w-1/2 animate-shimmer"></div>
                      <div className="bg-muted rounded h-3 w-2/3 animate-shimmer"></div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {/* Courses Display */}
          {!isLoading && (
            <>
              {data?.courses?.length > 0 ? (
                <motion.div 
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 0.6 }}
                  viewport={{ once: true }}
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                  {data.courses.map((course, index) => (
                    <motion.div
                      key={course._id}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      whileHover={{ y: -12, scale: 1.03 }}
                    >
                      <Course course={course} />
                    </motion.div>
                  ))}
                </motion.div>
              ) : (
                <motion.div
                  className="text-center py-20"
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.8 }}
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-muted mb-4">
                    <BookOpen className="w-8 h-8 text-muted-foreground" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">No courses available</h3>
                  <p className="text-muted-foreground">Check back soon for new courses!</p>
                </motion.div>
              )}
            </>
          )}
        </div>

        {/* CTA Section */}
        {data?.courses?.length > 0 && !isLoading && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mt-20 text-center"
          >
            <div className="p-12 rounded-2xl bg-gradient-to-r from-primary/10 via-secondary/10 to-primary/10 border border-primary/20 backdrop-blur-sm">
              <h3 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-foreground mb-4">
                Ready to <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Start Learning?</span>
              </h3>
              <p className="text-lg md:text-xl text-gray-700 dark:text-muted-foreground mb-8 max-w-2xl mx-auto">
                Browse all courses and find the perfect one for your learning goals
              </p>
              <motion.button
                onClick={() => navigate('/course/search')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center px-10 py-5 text-lg bg-gradient-to-r from-primary to-secondary text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Explore All Courses
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Courses;
