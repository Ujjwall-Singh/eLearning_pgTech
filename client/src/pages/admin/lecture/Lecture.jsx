import { Edit, Trash2 } from "lucide-react";
import React from "react";
import { useNavigate } from "react-router-dom";

const Lecture = ({ lecture, courseId, index }) => {
  const navigate = useNavigate();
  const goToUpdateLecture = () => {
    navigate(`${lecture._id}`);
  };

  return (
    <div className="flex items-center justify-between bg-gradient-to-r from-white to-gray-50 dark:from-gray-900 dark:to-gray-800 px-5 py-3 rounded-lg my-3 border-2 border-gray-200 dark:border-gray-700 hover:shadow-md hover:border-purple-300 dark:hover:border-purple-600 transition-all duration-300">
      <div className="flex-1">
        <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-1">
          Lecture {index + 1}
        </p>
        <h2 className="text-base font-bold text-gray-900 dark:text-white truncate max-w-md">
          {lecture.lectureTitle}
        </h2>
      </div>
      <div className="flex items-center gap-3 ml-4">
        <button
          onClick={goToUpdateLecture}
          className="p-2 rounded-lg bg-blue-100 dark:bg-blue-900/30 hover:bg-blue-200 dark:hover:bg-blue-800/50 transition-colors duration-300"
          title="Edit lecture"
        >
          <Edit
            size={18}
            className="text-blue-600 dark:text-blue-400"
          />
        </button>
      </div>
    </div>
  );
};

export default Lecture;
