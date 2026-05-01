import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, User, Mail, Shield, BookOpen, Award, Clock, Edit2, Camera, TrendingUp } from "lucide-react";
import React, { useEffect, useState } from "react";
import Course from "./Course";
import {
  useLoadUserQuery,
  useUpdateUserMutation,
} from "@/features/api/authApi";
import { useProfileStats } from "./ProfileStatsCalculator";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const Profile = () => {
  const [name, setName] = useState("");
  const [profilePhoto, setProfilePhoto] = useState("");

  const { data, isLoading, refetch } = useLoadUserQuery();
  const [
    updateUser,
    {
      data: updateUserData,
      isLoading: updateUserIsLoading,
      isError,
      error,
      isSuccess,
    },
  ] = useUpdateUserMutation();

  const onChangeHandler = (e) => {
    const file = e.target.files?.[0];
    if (file) setProfilePhoto(file);
  };

  const updateUserHandler = async () => {
    const formData = new FormData();
    formData.append("name", name);
    formData.append("profilePhoto", profilePhoto);
    await updateUser(formData);
  };

  useEffect(() => {
    refetch();
  }, []);

  useEffect(() => {
    if (isSuccess) {
      refetch();
      toast.success(data.message || "Profile updated.");
    }
    if (isError) {
      toast.error(error.message || "Failed to update profile");
    }
  }, [error, updateUserData, isSuccess, isError]);

  if (isLoading) return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="text-center">
        <Loader2 className="w-12 h-12 animate-spin text-primary mx-auto mb-4" />
        <p className="text-lg font-semibold">Loading your profile...</p>
      </div>
    </div>
  );
  
  if (!data || !data.user) return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="text-center">
        <p className="text-lg font-semibold text-red-500">Failed to load profile data</p>
      </div>
    </div>
  );

  const user = data.user;
  const navigate = useNavigate();

  // Get dynamic stats using the helper hook
  const profileStats = useProfileStats(user?.enrolledCourses || []);

  const stats = [
    { 
      icon: BookOpen, 
      label: "Enrolled Courses", 
      value: profileStats.enrolledCount, 
      color: "from-blue-500 to-cyan-500",
      subtitle: `${profileStats.inProgressCount} in progress`
    },
    { 
      icon: Award, 
      label: "Completed", 
      value: profileStats.completedCount, 
      color: "from-green-500 to-emerald-500",
      subtitle: `${profileStats.completedCount} courses done`
    },
    { 
      icon: Clock, 
      label: "Learning Hours", 
      value: `${profileStats.completedHours}/${profileStats.totalHours}h`, 
      color: "from-orange-500 to-red-500",
      subtitle: `${profileStats.completedLectures}/${profileStats.totalLectures} lectures`
    },
    { 
      icon: TrendingUp, 
      label: "Overall Progress", 
      value: `${profileStats.overallProgress}%`, 
      color: "from-purple-500 to-pink-500",
      subtitle: profileStats.overallProgress === 100 ? "All done!" : "Keep going!"
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="p-3 bg-gradient-to-br from-primary to-secondary rounded-2xl shadow-lg">
              <User className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-primary via-purple-600 to-secondary bg-clip-text text-transparent">
                My Profile
              </h1>
              <p className="text-muted-foreground mt-1">Manage your account and track your progress</p>
            </div>
          </div>
        </motion.div>

        {/* Profile Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Card className="border-none shadow-xl mb-8 overflow-hidden">
            <div className="h-32 bg-gradient-to-r from-primary via-purple-500 to-secondary relative">
              <div className="absolute inset-0 bg-black/10"></div>
            </div>
            <CardContent className="relative pt-0 pb-8">
              <div className="flex flex-col md:flex-row items-center md:items-start gap-6 -mt-16">
                {/* Avatar */}
                <div className="relative group">
                  <Avatar className="h-32 w-32 border-4 border-white dark:border-gray-800 shadow-2xl ring-4 ring-primary/20">
                    <AvatarImage
                      src={user?.photoUrl || "https://github.com/shadcn.png"}
                      alt={user?.name}
                    />
                    <AvatarFallback className="text-3xl bg-gradient-to-br from-primary to-secondary text-white">
                      {user?.name?.charAt(0)?.toUpperCase() || "U"}
                    </AvatarFallback>
                  </Avatar>
                  <div className="absolute inset-0 bg-black/40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer">
                    <Camera className="w-8 h-8 text-white" />
                  </div>
                </div>

                {/* User Info */}
                <div className="flex-1 text-center md:text-left mt-4 md:mt-16">
                  <h2 className="text-3xl font-bold mb-2">{user?.name || "User"}</h2>
                  <div className="flex flex-col md:flex-row gap-4 mb-4">
                    <div className="flex items-center justify-center md:justify-start gap-2 text-muted-foreground">
                      <Mail className="w-4 h-4" />
                      <span>{user?.email}</span>
                    </div>
                    <div className="flex items-center justify-center md:justify-start gap-2">
                      <Shield className="w-4 h-4 text-primary" />
                      <span className="px-3 py-1 bg-gradient-to-r from-primary/10 to-secondary/10 text-primary rounded-full text-sm font-semibold">
                        {user?.role?.toUpperCase() || "STUDENT"}
                      </span>
                    </div>
                  </div>
                  
                  {/* Edit Button */}
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button className="bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white shadow-lg hover:shadow-xl transition-all duration-300">
                        <Edit2 className="w-4 h-4 mr-2" />
                        Edit Profile
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[500px]">
                      <DialogHeader>
                        <DialogTitle className="text-2xl font-bold">Edit Your Profile</DialogTitle>
                        <DialogDescription className="text-base">
                          Update your name or upload a new profile picture to personalize your account.
                        </DialogDescription>
                      </DialogHeader>
                      <div className="grid gap-6 py-4">
                        <div className="space-y-2">
                          <Label htmlFor="name" className="text-base font-semibold">Full Name</Label>
                          <Input
                            id="name"
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder={user?.name || "Enter your name"}
                            className="h-12 text-base"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="photo" className="text-base font-semibold">Profile Photo</Label>
                          <div className="flex items-center gap-4">
                            <Avatar className="h-16 w-16">
                              <AvatarImage src={profilePhoto ? URL.createObjectURL(profilePhoto) : user?.photoUrl} />
                              <AvatarFallback>{user?.name?.charAt(0)?.toUpperCase()}</AvatarFallback>
                            </Avatar>
                            <Input
                              id="photo"
                              onChange={onChangeHandler}
                              type="file"
                              accept="image/*"
                              className="flex-1 h-12"
                            />
                          </div>
                        </div>
                      </div>
                      <DialogFooter>
                        <Button
                          disabled={updateUserIsLoading}
                          onClick={updateUserHandler}
                          className="w-full h-12 bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white text-base font-semibold"
                        >
                          {updateUserIsLoading ? (
                            <>
                              <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Saving Changes...
                            </>
                          ) : (
                            "Save Changes"
                          )}
                        </Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Stats Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
        >
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index} className="border-none shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden group">
                <CardContent className="p-6 relative">
                  <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
                  <div className="flex items-center justify-between relative z-10 mb-2">
                    <div className="flex-1">
                      <p className="text-sm text-muted-foreground font-medium mb-1">{stat.label}</p>
                      <p className="text-3xl font-bold">
                        {profileStats.isLoading ? (
                          <span className="inline-block w-16 h-8 bg-gray-200 dark:bg-gray-700 animate-pulse rounded" />
                        ) : (
                          stat.value
                        )}
                      </p>
                      {stat.subtitle && (
                        <p className="text-xs text-muted-foreground mt-1">{stat.subtitle}</p>
                      )}
                    </div>
                    <div className={`p-3 bg-gradient-to-br ${stat.color} rounded-xl shadow-md group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </motion.div>

        {/* Enrolled Courses */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl shadow-xl p-6 sm:p-8"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold flex items-center gap-2">
                <BookOpen className="w-6 h-6 text-primary" />
                Enrolled Courses
              </h2>
              <p className="text-muted-foreground mt-1">
                {user?.enrolledCourses?.length || 0} {user?.enrolledCourses?.length === 1 ? "course" : "courses"} in progress
              </p>
            </div>
            <Button
              onClick={() => navigate('/course/search')}
              variant="outline"
              className="border-2 border-primary text-primary hover:bg-primary hover:text-white transition-all"
            >
              Browse Courses
            </Button>
          </div>

          {!user?.enrolledCourses || user.enrolledCourses.length === 0 ? (
            <div className="text-center py-20">
              <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full mb-6">
                <BookOpen className="w-12 h-12 text-primary" />
              </div>
              <h3 className="text-2xl font-bold mb-3">No Courses Yet</h3>
              <p className="text-muted-foreground text-lg mb-6 max-w-md mx-auto">
                You haven't enrolled in any courses yet. Start your learning journey today!
              </p>
              <Button
                onClick={() => navigate('/course/search')}
                className="bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white"
              >
                Explore Courses
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {user.enrolledCourses.map((course, index) => (
                <motion.div
                  key={course._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 * index }}
                >
                  <Course course={course} />
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default Profile;
