import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useGetCourseDetailWithStatusQuery } from "@/features/api/purchaseApi";
import BuyCourseButton from "@/components/BuyCourseButton";
import axios from "axios";
import { BadgeInfo, Lock, PlayCircle } from "lucide-react";
import ReactPlayer from "react-player";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";
import { useSelector } from "react-redux";
import CourseDiscussion from "@/components/CourseDiscussion";

const CourseDetail = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const currentUserId = useSelector((state) => state.auth.user?._id);

  const { data, isLoading, isError, refetch } = useGetCourseDetailWithStatusQuery(courseId);

  if (isLoading) return (
    <div className="min-h-screen bg-gradient-to-br from-blue-200 via-orange-200 to-purple-200 dark:from-background dark:via-background dark:to-background flex items-center justify-center">
      <div className="text-center">
        <div className="inline-block animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-primary mb-4"></div>
        <h2 className="text-xl font-semibold text-foreground">Loading course details...</h2>
      </div>
    </div>
  );
  if (isError) return (
    <div className="min-h-screen bg-gradient-to-br from-blue-200 via-orange-200 to-purple-200 dark:from-background dark:via-background dark:to-background flex items-center justify-center">
      <div className="text-center">
        <h2 className="text-xl font-semibold text-destructive">Failed to load course details</h2>
      </div>
    </div>
  );

  const { course, purchased } = data;

  const handleEnroll = async () => {
    try {
      await axios.post(
        "http://localhost:8080/api/v1/purchase/enroll",
        { courseId },
        { withCredentials: true }
      );
      toast.success("Enrolled Successfully!");
      // Refetch the data to update the purchased status
      await refetch();
    } catch {
      toast.error("Failed to enroll in course");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-200 via-orange-200 to-purple-200 dark:from-background dark:via-background dark:to-background text-foreground pt-20 pb-10 px-2 md:px-0 relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-secondary/30 rounded-full blur-3xl animate-pulse-soft"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-primary/30 rounded-full blur-3xl animate-pulse-soft"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-pink-400/25 rounded-full blur-3xl"></div>
        <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] bg-cyan-400/20 rounded-full blur-3xl"></div>
      </div>
      
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-10 items-start relative z-10">
        {/* Video & Actions */}
        <div className="w-full md:w-2/5">
          <Card className="rounded-2xl shadow-xl border-2 border-primary/20">
            <CardContent className="p-4 space-y-4">
              <div className="aspect-video overflow-hidden rounded-xl border-2 border-primary/30">
                <ReactPlayer
                  url={course?.lectures?.[0]?.videoUrl}
                  controls
                  width="100%"
                  height="100%"
                />
              </div>
              <h4 className="text-base font-semibold text-primary">
                {course?.lectures?.[0]?.lectureTitle || "Preview"}
              </h4>
              <Separator className="bg-border" />
            </CardContent>
            <CardFooter className="p-4">
              {purchased ? (
                <Button className="w-full bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white font-bold text-lg py-2 rounded-xl shadow-lg" onClick={() => navigate(`/course-progress/${courseId}`)}>
                  Continue Course
                </Button>
              ) : (
                <BuyCourseButton courseId={courseId} coursePrice={course?.coursePrice || 0} />
              )}
            </CardFooter>
          </Card>
        </div>
        {/* Info & Content */}
        <div className="flex-1 w-full space-y-8">
          <div className="bg-card rounded-2xl shadow-xl border-2 border-primary/20 p-8">
            <h1 className="text-3xl md:text-4xl font-extrabold mb-2 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">{course?.courseTitle}</h1>
            <p className="text-lg text-primary/80 mb-2 font-semibold italic">{course?.subTitle}</p>
            <div className="flex flex-wrap items-center gap-4 mb-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1"><BadgeInfo size={16} /> Last updated {course?.createdAt?.split("T")[0]}</span>
              <span>• Students Enrolled: {course?.enrolledStudents?.length || 0}</span>
            </div>
            <Separator className="my-4 bg-border" />
            <div className="flex items-center gap-4 mt-4">
              <img
                src={course?.creator?.photoUrl || "https://github.com/shadcn.png"}
                alt={course?.creator?.name || "Instructor"}
                className="w-14 h-14 rounded-full border-2 border-primary shadow-lg"
              />
              <div>
                <div className="text-base font-bold text-primary">{course?.creator?.name}</div>
                <div className="text-xs text-muted-foreground italic">Instructor</div>
              </div>
            </div>
          </div>
          <div className="bg-card rounded-2xl shadow-xl border-2 border-primary/20 p-8">
            <h3 className="text-xl font-bold mb-4 text-primary">Course Description</h3>
            <p
              className="text-foreground text-base leading-relaxed mb-8"
              dangerouslySetInnerHTML={{ __html: course?.description }}
            />
            <Card className="bg-card border-2 border-primary/20 shadow-lg rounded-2xl">
              <CardHeader>
                <CardTitle className="text-lg text-primary">Course Content</CardTitle>
                <CardDescription className="text-muted-foreground">
                  {course?.lectures?.length || 0} Lecture{course?.lectures?.length !== 1 && "s"} included
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                {course.lectures.map((lecture, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2 px-3 py-2 text-sm rounded-md hover:bg-primary/10 transition"
                  >
                    {lecture.isPreviewFree ? (
                      <PlayCircle size={16} className="text-green-500" />
                    ) : (
                      <Lock size={16} className="text-primary/60" />
                    )}
                    <span className="text-foreground font-medium">{lecture.lectureTitle}</span>

                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
          {/* Course Discussion Section */}
          <div className="bg-card rounded-2xl shadow-xl border-2 border-primary/20 p-8">
            <h3 className="text-xl font-bold mb-4 text-primary">Course Discussion</h3>
            <CourseDiscussion courseId={courseId} token={localStorage.getItem("token")} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetail;
