import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { 
  BookOpen, 
  Users, 
  Award, 
  Clock, 
  Target, 
  Zap, 
  Play, 
  Star, 
  TrendingUp, 
  Globe, 
  Shield, 
  Heart,
  ChevronRight,
  CheckCircle,
  ArrowRight
} from "lucide-react";

const Content = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: BookOpen,
      title: "Expert Instructors",
      description: "Learn from industry professionals with years of experience"
    },
    {
      icon: Users,
      title: "Community Learning",
      description: "Connect with peers and share knowledge in our learning community"
    },
    {
      icon: Award,
      title: "Certification",
      description: "Earn certificates upon completion of courses"
    },
    {
      icon: Clock,
      title: "Flexible Schedule",
      description: "Learn at your own pace, anytime, anywhere"
    }
  ];

  const stats = [
    { number: "10K+", label: "Active Students", icon: Users },
    { number: "500+", label: "Expert Courses", icon: BookOpen },
    { number: "95%", label: "Success Rate", icon: TrendingUp },
    { number: "24/7", label: "Support Available", icon: Shield }
  ];

  const categories = [
    {
      title: "Web Development",
      icon: Globe,
      color: "from-blue-500 to-cyan-500",
      courses: 45,
      description: "Master modern web technologies"
    },
    {
      title: "Data Science",
      icon: TrendingUp,
      color: "from-purple-500 to-pink-500",
      courses: 32,
      description: "Learn data analysis and ML"
    },
    {
      title: "Mobile Development",
      icon: Zap,
      color: "from-green-500 to-emerald-500",
      courses: 28,
      description: "Build iOS and Android apps"
    },
    {
      title: "Design & UX",
      icon: Heart,
      color: "from-yellow-500 to-orange-500",
      courses: 38,
      description: "Create beautiful user experiences"
    }
  ];

  return (
    <>
      {/* About Section */}
      <div className="sm:flex items-center max-w-screen mx-auto px-10 py-12 bg-gradient-to-br from-blue-200 via-orange-200 to-purple-200 dark:from-gray-900 dark:to-gray-800 relative overflow-hidden">
        {/* Decorative Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/25 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary/25 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-pink-400/20 rounded-full blur-3xl"></div>
        </div>
        <motion.div
          className="sm:w-1/2 p-10 relative z-10"
          initial={{ rotateY: -45, opacity: 0 }}
          whileInView={{ rotateY: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <div className="image object-center text-center">
            <motion.img
              src="https://i.pinimg.com/1200x/c1/55/bb/c155bbaf77944bfa767d8b357c53583b.jpg"
              alt="About"
              className="mx-auto rounded-2xl shadow-2xl"
              whileHover={{ scale: 1.05, rotate: 2 }}
              transition={{ type: "spring", stiffness: 100 }}
            />
          </div>
        </motion.div>

        <motion.div
          className="sm:w-1/2 p-5 relative z-10"
          initial={{ x: 100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <div className="text">
            <span className="text-primary border-b-2 border-primary uppercase font-semibold text-base">
              About us
            </span>
            <h2 className="my-4 font-bold text-4xl sm:text-5xl dark:text-white">
              About <span className="text-primary">Our Platform</span>
            </h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6 text-lg">
              We deliver high-quality e-learning experiences through engaging lectures,
              video content, interactive modules, and personalized learning paths to
              help you unlock your true potential.
            </p>
            <button 
              onClick={() => navigate('/course/search')}
              className="inline-flex items-center px-8 py-4 text-lg bg-gradient-to-r from-primary to-secondary text-white rounded-full hover:from-primary/90 hover:to-secondary/90 transition-all"
            >
              Explore Courses <ArrowRight className="w-5 h-5 ml-2" />
            </button>
          </div>
        </motion.div>
      </div>

      {/* Features Section */}
      <div className="bg-gradient-to-br from-blue-200 via-orange-200 to-purple-200 dark:bg-gray-900 py-16 relative overflow-hidden">
        {/* Decorative Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-primary/25 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-secondary/25 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 right-1/4 w-[400px] h-[400px] bg-cyan-400/20 rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <motion.div
            className="text-center mb-12"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Why Choose <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Our Platform?</span>
            </h2>
            <p className="text-lg md:text-xl text-gray-700 dark:text-gray-400 max-w-2xl mx-auto">
              We provide everything you need to succeed in your learning journey
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <motion.div
                  key={index}
                  className="text-center p-6 rounded-xl bg-gradient-to-br from-primary/10 to-secondary/10 dark:from-primary/20 dark:to-secondary/20 hover:shadow-lg transition-all duration-300 cursor-pointer"
                  initial={{ y: 50, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05 }}
                  onClick={() => navigate('/course/search')}
                >
                  <div className="w-16 h-16 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    {feature.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-gradient-to-br from-blue-200 via-orange-200 to-purple-200 dark:from-primary dark:to-secondary py-16 relative overflow-hidden">
        {/* Decorative Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/30 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary/30 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-purple-400/25 rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="grid md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const IconComponent = stat.icon;
              return (
                <motion.div
                  key={index}
                  className="text-center bg-white/40 dark:bg-white/10 backdrop-blur-sm rounded-2xl p-8 shadow-lg"
                  initial={{ y: 50, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.08, y: -8 }}
                >
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <IconComponent className="w-12 h-12 mx-auto mb-4 text-gray-800 dark:text-white/80" />
                  </motion.div>
                  <div className="text-4xl font-bold mb-2 text-gray-900 dark:text-white">{stat.number}</div>
                  <div className="text-gray-700 dark:text-white/80">{stat.label}</div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Categories Section */}
      <div className="bg-gradient-to-br from-blue-200 via-orange-200 to-purple-200 dark:bg-gray-800 py-16 relative overflow-hidden">
        {/* Decorative Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/25 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary/25 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 left-1/4 w-[400px] h-[400px] bg-purple-400/20 rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <motion.div
            className="text-center mb-12"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Popular <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Learning Categories</span>
            </h2>
            <p className="text-lg md:text-xl text-gray-700 dark:text-gray-400 max-w-2xl mx-auto">
              Explore our diverse range of courses across different domains
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category, index) => {
              const IconComponent = category.icon;
              return (
                <motion.div
                  key={index}
                  className="bg-gradient-to-br from-white via-blue-50 to-orange-50 dark:bg-gray-900 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer group"
                  initial={{ y: 50, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05 }}
                  onClick={() => navigate('/course/search')}
                >
                  <div className={`w-16 h-16 bg-gradient-to-r ${category.color} rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                    {category.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    {category.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-primary dark:text-primary font-medium">
                      {category.courses} Courses
                    </span>
                    <ChevronRight className="w-5 h-5 text-primary dark:text-primary group-hover:translate-x-1 transition-transform" />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-br from-blue-200 via-orange-200 to-purple-200 dark:from-primary/90 dark:to-secondary/90 py-16 relative overflow-hidden">
        {/* Decorative Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-primary/30 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-secondary/30 rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              Ready to Start Learning?
            </h2>
            <p className="text-xl md:text-2xl text-gray-700 dark:text-white/80 mb-8 max-w-2xl mx-auto">
              Browse all courses and find the perfect one for your learning goals
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => navigate('/course/search')}
                className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-primary to-secondary text-white rounded-full font-semibold hover:from-primary/90 hover:to-secondary/90 transition-all shadow-lg hover:shadow-xl hover:scale-105 duration-300"
              >
                <Play className="w-5 h-5 mr-2" /> Explore All Courses
              </button>
              <button 
                onClick={() => navigate('/my-learning')}
                className="inline-flex items-center px-8 py-4 bg-white text-primary border-2 border-primary rounded-full font-semibold hover:bg-primary hover:text-white transition-all shadow-lg hover:shadow-xl hover:scale-105 duration-300"
              >
                View My Progress <ArrowRight className="w-5 h-5 ml-2" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default Content;
