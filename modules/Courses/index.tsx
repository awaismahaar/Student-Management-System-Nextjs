"use client";
import Image from "next/image";
import { useState, useMemo, useCallback } from "react";
import { allCourses, type Course } from "@/data/AllCourses";
import { useDebounce } from "@/hooks/useDebounce";
import { EmptyState } from "@/components/EmptyState";

// Skeleton component
function CourseSkeleton() {
  return (
    <div className="animate-pulse space-y-3">
      {[...Array(12)].map((_, i) => (
        <div key={i} className="h-16 bg-gray-200 rounded-lg" />
      ))}
    </div>
  );
}

function CoursesModule() {
  const [courses, setCourses] = useState<Course[]>(allCourses);
  const [filter, setFilter] = useState<"all" | Course["status"]>("all");
  const [search, setSearch] = useState("");
  const [loading] = useState(false);

  const debouncedSearchValue = useDebounce(search);

  // useMemo: only re-computes when courses or filter changes
  const filtered = useMemo(() => {
    let filteredResult;
    filteredResult =
      filter === "all"
        ? courses
        : courses.filter((course) => course.status === filter);

    filteredResult = filteredResult.filter((course) =>
      course.title
        .toLowerCase()
        .includes(debouncedSearchValue.trim().toLowerCase()),
    );
    return filteredResult;
  }, [courses, filter, debouncedSearchValue]);

  // useCallback: stable reference so child doesn't re-render
  const handleEnroll = useCallback((id: string) => {
    setCourses((prev) =>
      prev.map((course) =>
        course.id === id ? { ...course, status: "enrolled" } : course,
      ),
    );
  }, []);

  if (loading) return <CourseSkeleton />;

  return (
    <div className="p-4">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <h2 className="text-2xl font-semibold">Courses</h2>
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search..."
            className="w-full border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <select
            value={filter}
            onChange={(event) =>
              setFilter(event.target.value as "all" | Course["status"])
            }
            className="border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All</option>
            <option value="enrolled">Enrolled</option>
            <option value="available">Available</option>
            <option value="completed">Completed</option>
            <option value="waitlisted">Waitlisted</option>
          </select>
        </div>
      </div>
      <div className="grid gap-4">
        {filtered.length === 0 ? (
          <EmptyState title="No courses match this filter." />
        ) : (
          filtered.map((course) => (
            <div
              key={course.id}
              className="rounded-2xl border p-4 shadow-sm flex flex-col gap-4 sm:flex-row sm:items-center"
            >
              <div className="relative h-20 w-20 overflow-hidden rounded-lg">
                <Image
                  src={course.thumbnail}
                  alt={course.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <h3 className="text-lg leading-none font-semibold">
                    {course.title}
                  </h3>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs uppercase text-slate-500">
                    {course.status}
                  </span>
                </div>
                <p className="text-sm text-slate-600">{course.instructor}</p>
                <p className="mt-2 text-sm text-slate-500">
                  {course.schedule} · {course.room}
                </p>
              </div>
              <button
                disabled={course.status !== "available"}
                onClick={() => handleEnroll(course.id)}
                className="rounded-full bg-blue-600 px-4 py-2 text-sm text-white disabled:bg-slate-300 disabled:text-slate-500"
              >
                {course.status === "available" ? "Enroll" : "Enrolled"}
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default CoursesModule;
