import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  Code, 
  Database, 
  Smartphone, 
  Palette, 
  TrendingUp, 
  Users, 
  BookOpen, 
  Target,
  ArrowRight,
  Play,
  Clock,
  Award,
  CheckCircle
} from 'lucide-react';

const LearningPathways = () => {
  const navigate = useNavigate();

  const learningPaths = [
    {
      title: "Web Development",
      icon: Code,
      color: "from-blue-500 to-cyan-500",
      duration: "6-12 months",
      level: "Beginner to Advanced",
      courses: 24,
      description: "Master modern web technologies and build responsive websites",
      skills: ["HTML/CSS", "JavaScript", "React", "Node.js", "Database"],
      career: "Full-Stack Developer",
      salary: "$60K - $120K"
    },
    {
      title: "Data Science",
      icon: Database,
      color: "from-purple-500 to-pink-500",
      duration: "8-15 months",
      level: "Intermediate to Advanced",
      courses: 18,
      description: "Learn data analysis, machine learning, and statistical modeling",
      skills: ["Python", "R", "SQL", "Machine Learning", "Statistics"],
      career: "Data Scientist",
      salary: "$80K - $150K"
    },
    {
      title: "Mobile Development",
      icon: Smartphone,
      color: "from-green-500 to-emerald-500",
      duration: "6-10 months",
      level: "Beginner to Intermediate",
      courses: 16,
      description: "Build iOS and Android apps with modern frameworks",
      skills: ["React Native", "Flutter", "Swift", "Kotlin", "Firebase"],
      career: "Mobile App Developer",
      salary: "$70K - $130K"
    },
    {
      title: "UI/UX Design",
      icon: Palette,
      color: "from-yellow-500 to-orange-500",
      duration: "4-8 months",
      level: "Beginner to Intermediate",
      courses: 12,
      description: "Create beautiful and functional user experiences",
      skills: ["Figma", "Adobe XD", "Prototyping", "User Research", "Design Systems"],
      career: "UX Designer",
      salary: "$65K - $110K"
    }
  ];

  const features = [
    {
      icon: Target,
      title: "Structured Learning",
      description: "Follow carefully curated learning paths designed by industry experts"
    },
    {
      icon: Clock,
      title: "Flexible Schedule",
      description: "Learn at your own pace with 24/7 access to all course materials"
    },
    {
      icon: Award,
      title: "Certification",
      description: "Earn certificates upon completion of each learning path"
    },
    {
      icon: Users,
      title: "Community Support",
      description: "Join a community of learners and get help when you need it"
    }
  ];

  return (
    <div className="bg-gradient-to-br from-blue-200 via-orange-200 to-purple-200 dark:from-gray-900 dark:to-purple-900 relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/30 rounded-full blur-3xl animate-pulse-soft"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-secondary/30 rounded-full blur-3xl animate-pulse-soft"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-pink-400/20 rounded-full blur-3xl"></div>
        <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] bg-cyan-400/20 rounded-full blur-3xl"></div>
      </div>
      
      {/* Header Section */}
      <div className="py-20 relative z-10">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center justify-center mb-4">
              <Target className="w-8 h-8 text-purple-600 mr-3" />
              <h2 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white">
                Learning Pathways
              </h2>
            </div>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
              Choose your career path and follow structured learning journeys designed to take you from beginner to job-ready professional
            </p>
          </motion.div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {features.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <motion.div
                  key={index}
                  className="text-center p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg"
                  initial={{ y: 50, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    {feature.description}
                  </p>
                </motion.div>
              );
            })}
          </div>

          {/* Learning Paths Grid */}
          <div className="grid lg:grid-cols-2 gap-8">
            {learningPaths.map((path, index) => {
              const IconComponent = path.icon;
              return (
                <motion.div
                  key={index}
                  className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 cursor-pointer group"
                  initial={{ y: 50, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.02 }}
                  onClick={() => navigate('/course/search')}
                >
                  {/* Header */}
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex items-center">
                      <div className={`w-16 h-16 bg-gradient-to-r ${path.color} rounded-xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform`}>
                        <IconComponent className="w-8 h-8 text-white" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                          {path.title}
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400">
                          {path.description}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-4 mb-6">
                    <div className="text-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                      <div className="text-lg font-bold text-gray-900 dark:text-white">{path.courses}</div>
                      <div className="text-xs text-gray-600 dark:text-gray-400">Courses</div>
                    </div>
                    <div className="text-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                      <div className="text-lg font-bold text-gray-900 dark:text-white">{path.duration}</div>
                      <div className="text-xs text-gray-600 dark:text-gray-400">Duration</div>
                    </div>
                    <div className="text-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                      <div className="text-lg font-bold text-gray-900 dark:text-white">{path.level}</div>
                      <div className="text-xs text-gray-600 dark:text-gray-400">Level</div>
                    </div>
                  </div>

                  {/* Skills */}
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Skills You'll Learn:</h4>
                    <div className="flex flex-wrap gap-2">
                      {path.skills.map((skill, skillIndex) => (
                        <span
                          key={skillIndex}
                          className="px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 rounded-full text-sm font-medium"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Career Info */}
                  <div className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl p-4 mb-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white">Career Path:</h4>
                        <p className="text-gray-600 dark:text-gray-400">{path.career}</p>
                      </div>
                      <div className="text-right">
                        <h4 className="font-semibold text-gray-900 dark:text-white">Avg. Salary:</h4>
                        <p className="text-green-600 dark:text-green-400 font-semibold">{path.salary}</p>
                      </div>
                    </div>
                  </div>

                  {/* CTA Button */}
                  <button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 rounded-xl font-semibold hover:from-purple-700 hover:to-pink-700 transition-all duration-300 flex items-center justify-center group">
                    <Play className="w-5 h-5 mr-2" />
                    Start Learning Path
                    <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                  </button>
                </motion.div>
              );
            })}
          </div>

          {/* Bottom CTA */}
          <motion.div
            className="text-center mt-16"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Ready to Transform Your Career?
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto">
              Join thousands of learners who have successfully transitioned into new careers with our structured learning pathways
            </p>
            <button 
              onClick={() => navigate('/course/search')}
              className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full font-semibold hover:from-purple-700 hover:to-pink-700 transition-all duration-300 transform hover:scale-105"
            >
              <BookOpen className="w-5 h-5 mr-2" />
              Explore All Pathways
              <ArrowRight className="w-5 h-5 ml-2" />
            </button>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default LearningPathways; 