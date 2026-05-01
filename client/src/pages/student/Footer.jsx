import React from "react";
import { useNavigate } from "react-router-dom";
import { 
  BookOpen, 
  Users, 
  Award, 
  Clock, 
  Mail, 
  Phone, 
  MapPin, 
  Facebook, 
  Globe, 
  Instagram, 
  Linkedin, 
  Youtube,
  Heart,
  ArrowRight
} from "lucide-react";

const Footer = () => {
  const navigate = useNavigate();

  const quickLinks = [
    { name: "Browse Courses", path: "/course/search" },
    { name: "My Learning", path: "/my-learning" },
    { name: "Profile", path: "/profile" },
    { name: "About Us", path: "#" },
    { name: "Contact", path: "#" }
  ];

  const learningCategories = [
    { name: "Web Development", path: "/course/search" },
    { name: "Data Science", path: "/course/search" },
    { name: "Mobile Development", path: "/course/search" },
    { name: "Design & UX", path: "/course/search" },
    { name: "Business", path: "/course/search" }
  ];

  const supportLinks = [
    { name: "Help Center", path: "#" },
    { name: "Student Resources", path: "#" },
    { name: "Certification", path: "#" },
    { name: "Community", path: "#" },
    { name: "Feedback", path: "#" }
  ];

  const socialLinks = [
    { name: "Website", icon: Globe, url: "https://pgtechsolutions.com/" },
    { name: "LinkedIn", icon: Linkedin, url: "https://www.linkedin.com/company/pg-tech-solutions/?originalSubdomain=in" },
    { name: "Instagram", icon: Instagram, url: "#" },
    { name: "Facebook", icon: Facebook, url: "#" },
    { name: "YouTube", icon: Youtube, url: "#" }
  ];

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-500/5 rounded-full blur-3xl"></div>
      </div>
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 pt-16 pb-8 relative z-10">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Company Info */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center group cursor-pointer">
              <div className="w-14 h-14 bg-gradient-to-r from-primary to-secondary rounded-xl flex items-center justify-center mr-3 shadow-xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                <BookOpen className="w-7 h-7 text-white" />
              </div>
              <span className="text-3xl font-black">
                <span className="text-white drop-shadow-lg group-hover:text-gray-100 transition-colors duration-300">PGTECH </span>
                <span className="bg-gradient-to-r from-primary via-red-500 to-secondary bg-clip-text text-transparent drop-shadow-2xl animate-pulse-soft group-hover:from-red-500 group-hover:via-orange-500 group-hover:to-yellow-500 transition-all duration-300">E-Learning</span>
              </span>
            </div>
            <p className="text-gray-300 leading-relaxed max-w-md">
              Empowering learners worldwide with high-quality education. Join our community 
              and unlock your potential with expert-led courses and interactive learning experiences.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, idx) => {
                const IconComponent = social.icon;
                return (
                  <a 
                    key={idx} 
                    href={social.url} 
                    className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-gradient-to-r hover:from-primary hover:to-secondary transition-all duration-300 hover:scale-110 shadow-md"
                    aria-label={social.name}
                  >
                    <IconComponent className="w-5 h-5 text-white" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link, i) => (
                <li key={i}>
                  <button 
                    onClick={() => navigate(link.path)}
                    className="text-gray-300 hover:text-white transition-colors duration-300 flex items-center group"
                  >
                    <ArrowRight className="w-4 h-4 mr-2 opacity-0 group-hover:opacity-100 transition-opacity text-primary" />
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Learning Categories */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Learning Categories</h3>
            <ul className="space-y-3">
              {learningCategories.map((category, i) => (
                <li key={i}>
                  <button 
                    onClick={() => navigate(category.path)}
                    className="text-gray-300 hover:text-white transition-colors duration-300 flex items-center group"
                  >
                    <ArrowRight className="w-4 h-4 mr-2 opacity-0 group-hover:opacity-100 transition-opacity text-secondary" />
                    {category.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Support & Contact */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Support</h3>
            <ul className="space-y-3 mb-6">
              {supportLinks.map((support, i) => (
                <li key={i}>
                  <button 
                    onClick={() => navigate(support.path)}
                    className="text-gray-300 hover:text-white transition-colors duration-300 flex items-center group"
                  >
                    <ArrowRight className="w-4 h-4 mr-2 opacity-0 group-hover:opacity-100 transition-opacity text-accent" />
                    {support.name}
                  </button>
                </li>
              ))}
            </ul>
            
            <div className="space-y-3">
              <h4 className="text-sm font-semibold text-primary">Contact Info</h4>
              <div className="space-y-2 text-sm text-gray-300">
                <div className="flex items-center">
                  <Mail className="w-4 h-4 mr-2 text-primary" />
                  <a href="mailto:tech@pgtechsolutions.com" className="hover:text-white transition-colors">
                    tech@pgtechsolutions.com
                  </a>
                </div>
                <div className="flex items-center">
                  <Phone className="w-4 h-4 mr-2 text-primary" />
                  <a href="tel:+919815595408" className="hover:text-white transition-colors">
                    +91-9815595408
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="border-t border-white/10 pt-8 mb-8">
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="text-2xl font-semibold mb-4 text-white">
              Stay <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Updated</span>
            </h3>
            <p className="text-gray-300 mb-6">
              Subscribe to our newsletter for the latest courses, learning tips, and exclusive offers.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="flex-1 px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-primary shadow-sm"
              />
              <button className="px-6 py-3 bg-gradient-to-r from-primary to-secondary text-white rounded-lg hover:from-primary/90 hover:to-secondary/90 transition-all duration-300 font-semibold shadow-lg hover:shadow-xl hover:scale-105">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center text-gray-300 text-sm mb-4 md:mb-0">
            <span>© 2025 PGTECH E-Learning Platform. Made with</span>
            <Heart className="w-4 h-4 mx-1 text-red-500" />
            <span>for learners worldwide.</span>
          </div>
          <div className="flex space-x-6 text-sm">
            <button className="text-gray-300 hover:text-white transition-colors">Privacy Policy</button>
            <button className="text-gray-300 hover:text-white transition-colors">Terms of Service</button>
            <button className="text-gray-300 hover:text-white transition-colors">Cookie Policy</button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
