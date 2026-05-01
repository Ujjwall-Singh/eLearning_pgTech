import { useGetCourseProgressQuery } from "@/features/api/courseProgressApi";

// Helper hook to calculate profile stats with actual progress
export const useProfileStats = (courses) => {
  const progressQueries = courses.map(course => 
    useGetCourseProgressQuery(course._id)
  );

  let completedCount = 0;
  let totalLectures = 0;
  let completedLectures = 0;
  let inProgressCount = 0;

  progressQueries.forEach((query, index) => {
    if (query.data?.data) {
      const isCompleted = query.data.data.completed;
      const progress = query.data.data.progress || [];
      const courseLectures = courses[index].lectures?.length || 0;
      const viewed = progress.filter(p => p.viewed).length;

      totalLectures += courseLectures;
      completedLectures += viewed;

      if (isCompleted) {
        completedCount++;
      } else if (viewed > 0) {
        inProgressCount++;
      }
    } else {
      // If no progress data, count lectures from course
      const courseLectures = courses[index].lectures?.length || 0;
      totalLectures += courseLectures;
    }
  });

  // Calculate learning hours (30 min per lecture)
  const totalHours = Math.round(totalLectures * 0.5);
  const completedHours = Math.round(completedLectures * 0.5);

  // Calculate overall progress
  const overallProgress = totalLectures > 0 
    ? Math.round((completedLectures / totalLectures) * 100) 
    : 0;

  return {
    enrolledCount: courses.length,
    completedCount,
    inProgressCount,
    totalHours,
    completedHours,
    overallProgress,
    totalLectures,
    completedLectures,
    isLoading: progressQueries.some(q => q.isLoading),
  };
};
