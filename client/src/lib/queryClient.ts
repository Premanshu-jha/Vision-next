import { QueryClient, QueryFunction } from "@tanstack/react-query";
import * as data from "./data";

// Simple query function that routes to the right data function
const queryFn: QueryFunction = async ({ queryKey }) => {
  const path = queryKey.join("/");
  
  // Route to the appropriate data function
  if (path === "courses/featured") {
    return data.getFeaturedCourses();
  }
  
  if (path === "courses") {
    return data.getCourses();
  }
  
  if (path.startsWith("courses/by-instructor/")) {
    const id = path.split("/")[2];
    return data.getCoursesByInstructor(id);
  }
  
  if (path.startsWith("courses/")) {
    const id = path.split("/")[1];
    return data.getCourse(id);
  }
  
  if (path === "instructors/top") {
    return data.getTopInstructors();
  }
  
  if (path === "instructors/map") {
    return data.getInstructorsMap();
  }
  
  if (path === "instructors") {
    return data.getInstructors();
  }
  
  if (path.startsWith("instructors/")) {
    const id = path.split("/")[1];
    return data.getInstructor(id);
  }
  
  if (path === "enrollments") {
    return data.getEnrollments();
  }
  
  if (path.startsWith("enrollments/check/")) {
    const id = path.split("/")[2];
    return data.checkEnrollment(id);
  }
  
  if (path.startsWith("lessons/")) {
    const id = path.split("/")[1];
    return data.getLessons(id);
  }
  
  if (path === "live-classes") {
    return data.getLiveClasses();
  }
  
  if (path === "categories") {
    return data.getCategories();
  }
  
  if (path.startsWith("search?q=")) {
    const query = path.split("search?q=")[1];
    return data.search(decodeURIComponent(query));
  }
  
  return null;
}

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      queryFn,
      refetchInterval: false,
      refetchOnWindowFocus: false,
      staleTime: Infinity,
      retry: false,
    },
  },
});
