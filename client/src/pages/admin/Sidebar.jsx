import { ChartNoAxesColumn, SquareLibrary } from "lucide-react";
import React from "react";
import { Link, Outlet } from "react-router-dom";

const Sidebar = () => {
  return (
    <div className="flex h-screen">
      <div className="hidden lg:block w-[250px] sm:w-[300px] space-y-8 border-r border-border p-5 sticky top-0 h-screen overflow-y-auto">
        <div className="space-y-4">
          <Link to="dashboard" className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-gradient-to-r hover:from-primary/10 hover:to-secondary/10 transition-all duration-300 font-medium text-foreground">
            <ChartNoAxesColumn size={20} className="text-primary" />
            <h1 className="text-sm">Dashboard</h1>
          </Link>
          <Link to="course" className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-gradient-to-r hover:from-primary/10 hover:to-secondary/10 transition-all duration-300 font-medium text-foreground">
            <SquareLibrary size={20} className="text-secondary" />
            <h1 className="text-sm">Courses</h1>
          </Link>
        </div>
      </div>
    <div className="flex-1 p-6 overflow-y-auto">
        <Outlet/>
      </div>
    </div>
  );
};

export default Sidebar;
