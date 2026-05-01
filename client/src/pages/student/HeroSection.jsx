import React, { useState } from 'react';
import { Menu, X, Play, ChevronRight, Star, BookOpen, Users, Award, Clock, Target, Zap } from 'lucide-react';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import ThreeScene from './ThreeScene';
import { motion } from 'framer-motion';

const HeroSection = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const searchHandler = (e) => {
    e.preventDefault();
    if (searchQuery.trim() !== "") {
      navigate(`/course/search?query=${searchQuery}`);
    }
    setSearchQuery("");
  };

  const handleCardClick = (action) => {
    switch (action) {
      case 'courses':
        navigate('/course/search');
        break;
      case 'learning':
        navigate('/my-learning');
        break;
      case 'profile':
        navigate('/profile');
        break;
      default:
        break;
    }
  };

  const cardData = [
    {
      title: 'Masterclass Lectures',
      color: 'from-red-500 to-orange-500',
      shape: 'rounded',
      desc: 'High-quality recorded lectures by industry experts, structured to help you master each topic step-by-step.',
      icon: BookOpen,
      action: 'courses'
    },
    {
      title: 'Interactive Course Modules',
      color: 'from-blue-500 to-cyan-500',
      shape: 'rounded-full',
      desc: 'Immersive learning modules with quizzes, hands-on exercises, and interactive lessons for deep understanding.',
      icon: Users,
      action: 'courses'
    },
    {
      title: 'Video-Based Tutorials',
      color: 'from-red-600 to-rose-600',
      shape: 'rotate-45 rounded-lg',
      desc: 'Engaging video tutorials designed to make complex concepts simple through visual storytelling.',
      icon: Play,
      action: 'courses'
    },
    {
      title: 'Live Classes & Recordings',
      color: 'from-amber-500 to-yellow-500',
      shape: 'rounded-lg rotate-6',
      desc: 'Attend live sessions or watch the recordings anytime to stay updated and learn at your own pace.',
      icon: Clock,
      action: 'learning'
    },
    {
      title: 'Personalized Learning Paths',
      color: 'from-blue-600 to-blue-800',
      shape: 'rounded-xl scale-105',
      desc: 'Customized course journeys based on your skills, goals, and progress tracking.',
      icon: Target,
      action: 'profile'
    },
    {
      title: 'Certification Courses',
      color: 'from-orange-500 to-red-600',
      shape: 'skew-y-3 rounded-md',
      desc: 'Get certified with structured assessments and industry-recognized credentials.',
      icon: Award,
      action: 'courses'
    },
  ];

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-blue-200 via-orange-200 to-purple-200">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-[700px] h-[700px] bg-gradient-to-br from-primary/40 to-transparent rounded-full blur-3xl animate-pulse-soft"></div>
        <div className="absolute bottom-0 left-0 w-[700px] h-[700px] bg-gradient-to-tr from-secondary/40 to-transparent rounded-full blur-3xl animate-pulse-soft"></div>
        <div className="absolute top-1/3 right-1/4 w-[600px] h-[600px] bg-gradient-to-r from-accent/35 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 left-1/3 w-[550px] h-[550px] bg-gradient-to-l from-pink-400/30 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-cyan-400/25 via-purple-400/25 to-pink-400/25 rounded-full blur-3xl"></div>
        <div className="absolute top-20 left-20 w-[400px] h-[400px] bg-gradient-to-br from-green-400/25 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute bottom-40 right-40 w-[450px] h-[450px] bg-gradient-to-tl from-yellow-400/30 to-transparent rounded-full blur-3xl"></div>
      </div>
      


      <div className="relative z-20 min-h-screen">
        {/* Hero */}
        <div className="flex items-center justify-center min-h-[calc(100vh-100px)] px-6 lg:px-12">
          <div className="text-center max-w-4xl">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="mb-8"
            >
              <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-primary/10 to-secondary/10 backdrop-blur-md rounded-full border border-primary/30 hover:border-primary/50 transition-all duration-300">
                <Star className="w-4 h-4 mr-2 text-yellow-500 animate-pulse-soft" /> 
                <span className="bg-gradient-to-r from-yellow-600 to-orange-600 bg-clip-text text-transparent font-semibold">Welcome to Premium Learning</span>
              </div>
            </motion.div>

            {/* Main Heading */}
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-5xl md:text-7xl font-display font-bold text-gray-900 dark:text-foreground mb-6 leading-tight"
            >
              Find the <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Best Courses</span> <br/>
              <span className="text-3xl md:text-5xl text-gray-700 dark:text-muted-foreground">to Master Your Skills</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-lg md:text-xl text-gray-600 dark:text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed font-light"
            >
              Discover, Learn, and Upskill with our wide range of professional courses designed for your success
            </motion.p>

            {/* Search Bar */}
            <motion.form
              onSubmit={searchHandler}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex items-center bg-white dark:bg-card border-2 border-gray-200 dark:border-border rounded-full overflow-hidden max-w-2xl mx-auto mb-10 shadow-xl hover:shadow-2xl hover:border-primary transition-all duration-300"
            >
              <Input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search courses..."
                className="flex-grow border-none focus-visible:ring-0 px-6 py-4 text-foreground placeholder-gray-400 dark:placeholder-muted-foreground bg-transparent"
              />
              <Button
                type="submit"
                className="bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white px-8 py-4 rounded-r-full font-semibold transition-all duration-300"
              >
                Search
              </Button>
            </motion.form>

            {/* CTA Buttons */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <motion.button 
                onClick={() => navigate('/course/search')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group inline-flex items-center px-8 py-4 bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white font-semibold rounded-full transition-all duration-300 shadow-xl hover:shadow-2xl"
              >
                <Play className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" /> 
                Get Started Now
              </motion.button>
              <motion.button 
                onClick={() => navigate('/my-learning')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center px-8 py-4 bg-white dark:bg-card border-2 border-primary hover:border-secondary text-gray-900 dark:text-foreground font-semibold rounded-full transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                My Learning <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </motion.div>
          </div>
        </div>

        {/* Feature Cards */}
        <div className="px-6 lg:px-12 pb-20 bg-gradient-to-b from-transparent to-white/50 dark:to-background/50">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto"
          >
            {cardData.map((card, idx) => {
              const IconComponent = card.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -8 }}
                  onClick={() => handleCardClick(card.action)}
                  className="group cursor-pointer"
                >
                  <div className="h-full rounded-2xl border-2 border-gray-200 dark:border-border bg-gradient-to-r from-blue-200 via-orange-200 to-purple-200 dark:bg-card p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:border-primary hover:bg-white/20 hover:backdrop-blur-sm dark:hover:bg-primary/10">
                    {/* Icon Background */}
                    <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${card.color} p-0.5 mb-6 group-hover:scale-110 transition-transform duration-300`}>
                      <div className="w-full h-full rounded-lg bg-white flex items-center justify-center">
                        <IconComponent className="w-8 h-8 text-primary" />
                      </div>
                    </div>
                    
                    {/* Content */}
                    <h3 className="text-xl font-display font-bold text-gray-900 dark:text-foreground mb-3">
                      {card.title}
                    </h3>
                    <p className="text-gray-600 dark:text-muted-foreground leading-relaxed text-sm mb-4">
                      {card.desc}
                    </p>
                    
                    {/* Learn More Link */}
                    <div className="flex items-center text-primary font-semibold text-sm group-hover:translate-x-2 transition-transform duration-300">
                      Learn More <ChevronRight className="w-4 h-4 ml-1" />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
