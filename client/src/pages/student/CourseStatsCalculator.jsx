import { useGetCourseProgressQuery } from "@/features/api/courseProgressApi";

// Helper component to calculate course stats
export const useCourseStats = (courses) => {
  const progressQueries = courses.map(course => 
    useGetCourseProgressQuery(course._id)
  );

  let completedCount = 0;
  let inProgressCount = 0;
  let totalLectures = 0;
  let completedLectures = 0;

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
    }
  });

  const totalHours = Math.round(totalLectures * 0.5); // 30 min per lecture

  return {
    totalCourses: courses.length,
    completedCount,
    inProgressCount,
    totalHours,
    isLoading: progressQueries.some(q => q.isLoading),
  };
};
