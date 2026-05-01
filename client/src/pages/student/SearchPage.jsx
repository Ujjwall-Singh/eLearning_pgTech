
import React, { useState, useEffect } from "react";
import Filter from "./Filter";
import SearchResult from "./SearchResult";
import { Skeleton } from "@/components/ui/skeleton";
import { useGetSearchCourseQuery } from "@/features/api/courseApi";
import { Link, useSearchParams } from "react-router-dom";
import { AlertCircle, Search, Filter as FilterIcon, Grid, List, X, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

const SearchPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("query") || "";
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedLevels, setSelectedLevels] = useState([]);
  const [viewMode, setViewMode] = useState("list"); // "list" or "grid"
  const [sortBy, setSortBy] = useState("relevance"); // "relevance", "date"
  const [showFilters, setShowFilters] = useState(false);
  const [searchInput, setSearchInput] = useState(query);

  const { data, isLoading } = useGetSearchCourseQuery({
    searchQuery: query,
    categories: selectedCategories,
    levels: selectedLevels
  });

  const isEmpty = !isLoading && data?.courses?.length === 0;
  const hasResults = !isLoading && data?.courses?.length > 0;

  // Update search when query changes
  useEffect(() => {
    setSearchInput(query);
  }, [query]);

  const handleFilterChange = (categories) => {
    setSelectedCategories(categories);
  };

  const handleLevelChange = (levels) => {
    setSelectedLevels(levels);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchInput.trim()) {
      setSearchParams({ query: searchInput.trim() });
    }
  };

  const handleSortChange = (sortType) => {
    setSortBy(sortType);
  };

  const clearFilters = () => {
    setSelectedCategories([]);
    setSelectedLevels([]);
    setSortBy("relevance");
  };

  const getSortedCourses = () => {
    if (!data?.courses) return [];
    
    const courses = [...data.courses];
    
    switch (sortBy) {
      case "date":
        return courses.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      default:
        return courses;
    }
  };

  const sortedCourses = getSortedCourses();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-200 via-orange-200 to-purple-200 dark:from-background dark:via-background dark:to-background relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-secondary/30 rounded-full blur-3xl animate-pulse-soft"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-primary/30 rounded-full blur-3xl animate-pulse-soft"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-pink-400/25 rounded-full blur-3xl"></div>
        <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] bg-cyan-400/20 rounded-full blur-3xl"></div>
      </div>

      {/* Search Header */}
      <div className="bg-gradient-to-br from-blue-400/80 via-purple-400/80 to-pink-400/80 shadow-2xl relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
          <div className="text-center mb-6">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold mb-2">
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent drop-shadow-2xl">
                Find Your Perfect Course
              </span>
            </h1>
            <p className="text-white text-sm md:text-base lg:text-lg font-medium">Search from thousands of courses</p>
          </div>
          <form onSubmit={handleSearch} className="max-w-3xl mx-auto">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity"></div>
              <div className="relative bg-white/95 dark:bg-card/95 backdrop-blur-xl rounded-2xl shadow-2xl border-2 border-white/50 dark:border-border/50">
                <Search className="absolute left-5 top-1/2 transform -translate-y-1/2 text-primary w-6 h-6" />
                <Input
                  type="text"
                  placeholder="Search for courses..."
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  className="pl-14 pr-32 py-6 text-base md:text-lg border-0 focus:ring-2 focus:ring-primary rounded-2xl bg-transparent text-foreground placeholder-muted-foreground font-medium"
                />
                <Button
                  type="submit"
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white px-6 py-3 rounded-xl text-sm md:text-base font-semibold shadow-lg hover:shadow-xl transition-all"
                >
                  Search
                </Button>
              </div>
            </div>
          </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8 relative z-10">
        {/* Search Results Header */}
        {query && (
          <div className="mb-6 md:mb-8">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-4 md:mb-6 bg-white/80 dark:bg-card/80 backdrop-blur-xl rounded-2xl p-6 shadow-xl border-2 border-primary/20">
              <div className="space-y-2">
                <h1 className="text-xl md:text-2xl lg:text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  Search Results for "{query}"
                </h1>
                {hasResults && (
                  <p className="text-sm md:text-base text-muted-foreground">
                    Found <span className="font-bold text-primary text-lg">{data.courses.length}</span> courses
                    {selectedCategories.length > 0 && (
                      <span className="ml-2">
                        in <span className="font-semibold text-secondary">{selectedCategories.join(", ")}</span>
                      </span>
                    )}
                    {selectedLevels.length > 0 && (
                      <span className="ml-2">
                        • <span className="font-semibold text-secondary">{selectedLevels.map(l => l.charAt(0).toUpperCase() + l.slice(1)).join(", ")}</span> level
                      </span>
                    )}
                  </p>
                )}
              </div>
              {/* View Controls */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 md:gap-4">
                {/* Sort Dropdown */}
                <select
                  value={sortBy}
                  onChange={(e) => handleSortChange(e.target.value)}
                  className="w-full sm:w-auto bg-gradient-to-r from-primary/10 to-secondary/10 border-2 border-primary/30 rounded-xl px-4 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary shadow-lg hover:shadow-xl transition-all"
                >
                  <option value="relevance">Sort by Relevance</option>
                  <option value="date">Newest First</option>
                </select>

                {/* View Mode Toggle */}
                <div className="flex items-center bg-gradient-to-r from-primary/10 to-secondary/10 rounded-xl p-1.5 shadow-lg border-2 border-primary/20">
                  <Button
                    variant={viewMode === "list" ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setViewMode("list")}
                    className={`px-4 py-2 rounded-lg transition-all ${
                      viewMode === "list" 
                        ? "bg-gradient-to-r from-primary to-secondary text-white shadow-lg" 
                        : "hover:bg-primary/10"
                    }`}
                  >
                    <List className="w-4 h-4" />
                  </Button>
                  <Button
                    variant={viewMode === "grid" ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setViewMode("grid")}
                    className={`px-4 py-2 rounded-lg transition-all ${
                      viewMode === "grid" 
                        ? "bg-gradient-to-r from-primary to-secondary text-white shadow-lg" 
                        : "hover:bg-primary/10"
                    }`}
                  >
                    <Grid className="w-4 h-4" />
                  </Button>
                </div>

                {/* Filter Toggle - Mobile */}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowFilters(!showFilters)}
                  className="flex items-center gap-2 border-2 border-primary/30 bg-gradient-to-r from-primary/10 to-secondary/10 text-primary hover:bg-primary/20 lg:hidden rounded-xl px-4 py-3 font-semibold shadow-lg"
                >
                  <FilterIcon className="w-4 h-4" />
                  Filters
                  {(selectedCategories.length > 0 || selectedLevels.length > 0) && (
                    <Badge variant="secondary" className="ml-1 bg-gradient-to-r from-primary to-secondary text-white">
                      {selectedCategories.length + selectedLevels.length}
                    </Badge>
                  )}
                </Button>
              </div>
            </div>

            {/* Active Filters */}
            {(selectedCategories.length > 0 || selectedLevels.length > 0 || sortBy !== "relevance") && (
              <div className="flex items-center gap-2 mb-4 md:mb-6 flex-wrap bg-white/60 dark:bg-card/60 backdrop-blur-xl rounded-xl p-4 shadow-lg border-2 border-primary/20">
                <span className="text-sm font-semibold text-primary">Active filters:</span>
                {selectedCategories.map((category) => (
                  <Badge key={category} variant="secondary" className="flex items-center gap-1 bg-gradient-to-r from-primary/20 to-secondary/20 text-primary text-xs font-semibold px-3 py-1.5 rounded-lg border border-primary/30">
                    {category}
                    <button
                      onClick={() => setSelectedCategories(prev => prev.filter(c => c !== category))}
                      className="ml-1 hover:text-red-500 transition-colors"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </Badge>
                ))}
                {selectedLevels.map((level) => (
                  <Badge key={level} variant="secondary" className="flex items-center gap-1 bg-gradient-to-r from-purple/20 to-pink/20 text-purple-600 text-xs font-semibold px-3 py-1.5 rounded-lg border border-purple/30">
                    {level.charAt(0).toUpperCase() + level.slice(1)}
                    <button
                      onClick={() => setSelectedLevels(prev => prev.filter(l => l !== level))}
                      className="ml-1 hover:text-red-500 transition-colors"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </Badge>
                ))}
                {sortBy !== "relevance" && (
                  <Badge variant="secondary" className="flex items-center gap-1 bg-gradient-to-r from-secondary/20 to-primary/20 text-secondary text-xs font-semibold px-3 py-1.5 rounded-lg border border-secondary/30">
                    Sorted by {sortBy}
                    <button
                      onClick={() => setSortBy("relevance")}
                      className="ml-1 hover:text-red-500 transition-colors"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </Badge>
                )}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={clearFilters}
                  className="text-primary hover:text-primary/80 text-xs font-semibold hover:bg-primary/10 rounded-lg"
                >
                  Clear all
                </Button>
              </div>
            )}
          </div>
        )}

        <div className="flex flex-col xl:flex-row gap-6 lg:gap-8">
          {/* Filters Sidebar */}
          <div className={`xl:w-80 ${showFilters ? 'block' : 'hidden xl:block'}`}>
            <div className="sticky top-4">
              <Card className="shadow-2xl border-2 border-primary/30 bg-white/90 dark:bg-card/90 backdrop-blur-xl rounded-2xl overflow-hidden">
                <div className="bg-gradient-to-r from-primary to-secondary p-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-bold text-white flex items-center gap-2">
                      <FilterIcon className="w-5 h-5" />
                      Filters
                    </h3>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setShowFilters(false)}
                      className="xl:hidden text-white hover:bg-white/20"
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
                <CardContent className="p-4 md:p-6">
                  <Filter 
                    handleFilterChange={handleFilterChange} 
                    selectedCategories={selectedCategories}
                    selectedLevels={selectedLevels}
                    onLevelChange={handleLevelChange}
                  />
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Search Results */}
          <div className="flex-1">
            {isLoading ? (
              <div className="space-y-4 md:space-y-6">
                {Array.from({ length: 3 }).map((_, idx) => (
                  <CourseSkeleton key={idx} viewMode={viewMode} />
                ))}
              </div>
            ) : isEmpty ? (
              <CourseNotFound query={query} />
            ) : (
              <div className={
                viewMode === "grid" 
                  ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6" 
                  : "space-y-4 md:space-y-6"
              }>
                {sortedCourses.map((course) => (
                  <SearchResult key={course._id} course={course} viewMode={viewMode} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchPage;

// 🔹 Course Not Found
const CourseNotFound = ({ query }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-64 md:min-h-80 bg-gradient-to-br from-white/90 to-primary/10 dark:from-card/90 dark:to-primary/10 backdrop-blur-xl rounded-2xl shadow-2xl border-2 border-primary/30 p-6 md:p-8">
      <div className="p-6 rounded-full bg-gradient-to-br from-red-100 to-orange-100 dark:from-red-900/30 dark:to-orange-900/30 mb-6">
        <AlertCircle className="text-red-500 h-12 w-12 md:h-16 md:w-16" />
      </div>
      <h1 className="text-lg md:text-xl lg:text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-2 text-center">
        No courses found for "{query}"
      </h1>
      <p className="text-sm md:text-base text-muted-foreground mb-6 text-center max-w-md">
        Try adjusting your search terms or browse our courses.
      </p>
      <Link to="/">
        <Button className="bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white px-8 py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all">
          Browse All Courses
        </Button>
      </Link>
    </div>
  );
};

// ✅ Skeleton Loader
const CourseSkeleton = ({ viewMode }) => {
  if (viewMode === "grid") {
    return (
      <Card className="overflow-hidden">
        <div className="p-4 md:p-5">
          <Skeleton className="h-40 md:h-48 w-full rounded-lg mb-3 md:mb-4" />
          <Skeleton className="h-5 md:h-6 w-3/4 mb-2" />
          <Skeleton className="h-4 w-1/2 mb-3 md:mb-4" />
          <div className="flex items-center gap-2 mb-3 md:mb-4">
            <Skeleton className="h-6 w-6 rounded-full" />
            <Skeleton className="h-4 w-20" />
          </div>
          <div className="flex justify-between items-center">
            <Skeleton className="h-5 w-16" />
            <Skeleton className="h-8 w-20 md:w-24 rounded-full" />
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-4 md:p-6">
      <div className="flex flex-col lg:flex-row gap-4 md:gap-6">
        <Skeleton className="h-24 md:h-32 w-full lg:w-48 lg:h-40 rounded-lg flex-shrink-0" />
        <div className="flex-1 space-y-2 md:space-y-3">
          <Skeleton className="h-5 md:h-6 w-3/4" />
          <Skeleton className="h-4 w-1/2" />
          <div className="flex items-center gap-2">
            <Skeleton className="h-5 w-5 rounded-full" />
            <Skeleton className="h-4 w-24" />
          </div>
        </div>
        <div className="flex flex-col items-end justify-between">
          <Skeleton className="h-6 w-20 md:w-24 rounded-full" />
        </div>
      </div>
    </Card>
  );
};
