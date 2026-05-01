// import { Badge } from "@/components/ui/badge";
// import { Button } from "@/components/ui/button";
// import {
//   Table,
//   TableBody,
//   TableCaption,
//   TableCell,
//   TableFooter,
//   TableHead,
//   TableHeader,
//   TableRow,
// } from "@/components/ui/table";
// import { useGetCreatorCourseQuery } from "@/features/api/courseApi";
// import { Edit } from "lucide-react";
// import React from "react";
// import { useNavigate } from "react-router-dom";

// const invoices = [
//   {
//     invoice: "INV001",
//     paymentStatus: "Paid",
//     totalAmount: "$250.00",
//     paymentMethod: "Credit Card",
//   },
//   {
//     invoice: "INV002",
//     paymentStatus: "Pending",
//     totalAmount: "$150.00",
//     paymentMethod: "PayPal",
//   },
//   {
//     invoice: "INV003",
//     paymentStatus: "Unpaid",
//     totalAmount: "$350.00",
//     paymentMethod: "Bank Transfer",
//   },
//   {
//     invoice: "INV004",
//     paymentStatus: "Paid",
//     totalAmount: "$450.00",
//     paymentMethod: "Credit Card",
//   },
//   {
//     invoice: "INV005",
//     paymentStatus: "Paid",
//     totalAmount: "$550.00",
//     paymentMethod: "PayPal",
//   },
//   {
//     invoice: "INV006",
//     paymentStatus: "Pending",
//     totalAmount: "$200.00",
//     paymentMethod: "Bank Transfer",
//   },
//   {
//     invoice: "INV007",
//     paymentStatus: "Unpaid",
//     totalAmount: "$300.00",
//     paymentMethod: "Credit Card",
//   },
// ];

// const CourseTable = () => {
//     const {data, isLoading} = useGetCreatorCourseQuery();
//   const navigate = useNavigate();

//   if(isLoading) return <h1>Loading...</h1>
 
//   return (
//     <div>
//       <Button onClick={() => navigate(`create`)}>Create a new course</Button>
//       <Table>
//         <TableCaption>A list of your recent courses.</TableCaption>
//         <TableHeader>
//           <TableRow>
//             <TableHead className="w-[100px]">Price</TableHead>
//             <TableHead>Status</TableHead>
//             <TableHead>Title</TableHead>
//             <TableHead className="text-right">Action</TableHead>
//           </TableRow>
//         </TableHeader>
//         <TableBody>
//           {data.courses.map((course) => (
//             <TableRow key={course._id}>
//               <TableCell className="font-medium">{course?.coursePrice || "NA"}</TableCell>
//               <TableCell> <Badge>{course.isPublished ? "Published" : "Draft"}</Badge> </TableCell>
//               <TableCell>{course.courseTitle}</TableCell>
//               <TableCell className="text-right">
//                  <Button size='sm' variant='ghost' onClick={() => navigate(`${course._id}`)}><Edit/></Button>
//               </TableCell>
//             </TableRow>
//           ))}
//         </TableBody>
//       </Table>
//     </div>
//   );
// };

// export default CourseTable;
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useGetCreatorCourseQuery } from "@/features/api/courseApi";
import { Edit, Plus, BookOpen } from "lucide-react";
import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const CourseTable = () => {
  const { data, isLoading } = useGetCreatorCourseQuery();
  const navigate = useNavigate();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-4 border-purple-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  const totalCourses = data?.courses?.length || 0;
  const publishedCourses = data?.courses?.filter((c) => c.isPublished)?.length || 0;

  return (
    <div className="space-y-4">
      {/* Header Section */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="space-y-2"
      >
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">My Courses</h1>
            <p className="text-sm text-gray-600 mt-1">Create, manage, and publish your courses</p>
          </div>
          <Button onClick={() => navigate(`create`)} className="bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-700 hover:to-violet-700 text-white rounded-lg flex items-center gap-2">
            <Plus size={18} />
            New Course
          </Button>
        </div>
      </motion.div>

      {/* Stats Cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="grid grid-cols-1 sm:grid-cols-2 gap-4"
      >
        <Card className="bg-white shadow-lg border-0 rounded-2xl">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-gray-600">Total Courses</p>
                <p className="text-2xl font-bold text-purple-600 mt-1">{totalCourses}</p>
              </div>
              <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-white shadow-lg border-0 rounded-2xl">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-gray-600">Published</p>
                <p className="text-2xl font-bold text-blue-600 mt-1">{publishedCourses}</p>
              </div>
              <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Courses Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <Card className="bg-white shadow-lg border-0 rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <Table>
              <TableCaption className="text-xs text-gray-500">A list of your courses. Click to edit details or settings.</TableCaption>
              <TableHeader>
                <TableRow className="bg-gradient-to-r from-gray-50 to-gray-50 border-b border-gray-200">
                  <TableHead className="text-xs font-semibold text-gray-700">Course Title</TableHead>
                  <TableHead className="text-xs font-semibold text-gray-700">Status</TableHead>
                  <TableHead className="text-xs font-semibold text-gray-700 text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data?.courses?.length > 0 ? (
                  data.courses.map((course) => (
                    <TableRow key={course._id} className="hover:bg-gray-50 transition-colors border-b border-gray-100">
                      <TableCell className="text-sm text-gray-900 font-medium py-3">{course.courseTitle}</TableCell>
                      <TableCell className="py-3">
                        {course.isPublished ? (
                          <Badge className="bg-green-100 text-green-800 border-0 text-xs">Published</Badge>
                        ) : (
                          <Badge className="bg-yellow-100 text-yellow-800 border-0 text-xs">Draft</Badge>
                        )}
                      </TableCell>
                      <TableCell className="text-right py-3">
                        <Button
                          size="sm"
                          variant="ghost"
                          className="hover:bg-purple-100 rounded-lg"
                          onClick={() => navigate(`${course._id}`)}
                        >
                          <Edit size={16} />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={3} className="text-center py-8">
                      <div className="flex flex-col items-center justify-center">
                        <BookOpen className="w-12 h-12 text-gray-400 mb-2" />
                        <p className="text-sm text-gray-500">No courses yet. Create your first course!</p>
                      </div>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </Card>
      </motion.div>
    </div>
  );
};

export default CourseTable;
