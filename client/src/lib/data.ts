// Simple data functions - just return JSON data directly
import coursesData from '../data/courses.json';
import instructorsData from '../data/instructors.json';
import enrollmentsData from '../data/enrollments.json';
import liveClassesData from '../data/live-classes.json';
import categoriesData from '../data/categories.json';

// Get all courses
export function getCourses() {
  return coursesData.map(course => ({
    ...course,
    totalStudents: course.enrolledCount,
    language: "English",
    featured: course.isFeatured
  }));
}

// Get single course by ID
export function getCourse(id: string) {
  const course = coursesData.find(c => c.id === id);
  if (course) {
    const instructor = instructorsData.find(i => i.id === course.instructorId);
    const mappedInstructor = instructor ? {
      ...instructor,
      totalStudents: instructor.studentCount,
      totalCourses: instructor.courseCount,
      yearsExperience: 10
    } : undefined;
    
    return {
      ...course,
      instructor: mappedInstructor,
      totalStudents: course.enrolledCount,
      language: "English",
      featured: course.isFeatured,
      originalPrice: course.price + 50,
      learningPoints: [
        "Master the core concepts",
        "Build real-world projects",
        "Hands-on practical experience",
        "Industry best practices"
      ]
    };
  }
  return null;
}

// Get featured courses
export function getFeaturedCourses() {
  return coursesData.filter(c => c.isFeatured).slice(0, 4).map(course => ({
    ...course,
    totalStudents: course.enrolledCount,
    language: "English",
    featured: course.isFeatured
  }));
}

// Get all instructors
export function getInstructors() {
  return instructorsData.map(instructor => ({
    ...instructor,
    totalStudents: instructor.studentCount,
    totalCourses: instructor.courseCount,
    yearsExperience: 10
  }));
}

// Get single instructor
export function getInstructor(id: string) {
  const instructor = instructorsData.find(i => i.id === id);
  if (instructor) {
    return {
      ...instructor,
      totalStudents: instructor.studentCount,
      totalCourses: instructor.courseCount,
      yearsExperience: 10
    };
  }
  return null;
}

// Get enrolled courses
export function getEnrollments() {
  return enrollmentsData.map(enrollment => {
    const course = coursesData.find(c => c.id === enrollment.courseId);
    const instructor = course ? instructorsData.find(i => i.id === course.instructorId) : null;
    const mappedInstructor = instructor ? {
      ...instructor,
      totalStudents: instructor.studentCount,
      totalCourses: instructor.courseCount,
      yearsExperience: 10
    } : undefined;
    
    return {
      ...enrollment,
      course: course ? {
        ...course,
        totalStudents: course.enrolledCount,
        language: "English",
        featured: course.isFeatured
      } : undefined,
      instructor: mappedInstructor,
      completedAt: enrollment.completed ? new Date().toISOString() : null
    };
  });
}

// Get live classes with instructor info
export function getLiveClasses() {
  return liveClassesData.map(liveClass => {
    const course = coursesData.find(c => c.id === liveClass.courseId);
    const instructor = course ? instructorsData.find(i => i.id === course.instructorId) : null;
    const mappedInstructor = instructor ? {
      ...instructor,
      totalStudents: instructor.studentCount,
      totalCourses: instructor.courseCount,
      yearsExperience: 10
    } : undefined;
    
    return {
      ...liveClass,
      course: course ? {
        ...course,
        totalStudents: course.enrolledCount,
        language: "English",
        featured: course.isFeatured
      } : undefined,
      instructor: mappedInstructor,
      topic: liveClass.title,
      status: "scheduled"
    };
  });
}

// Get categories
export function getCategories() {
  return categoriesData;
}

// Get courses by instructor
export function getCoursesByInstructor(instructorId: string) {
  return coursesData
    .filter(c => c.instructorId === instructorId)
    .map(course => ({
      ...course,
      totalStudents: course.enrolledCount,
      language: "English",
      featured: course.isFeatured
    }));
}

// Get top instructors
export function getTopInstructors() {
  return instructorsData.slice(0, 4).map(instructor => ({
    ...instructor,
    totalStudents: instructor.studentCount,
    totalCourses: instructor.courseCount,
    yearsExperience: 10
  }));
}

// Get instructors map (id -> instructor)
export function getInstructorsMap() {
  const map: Record<string, any> = {};
  instructorsData.forEach(instructor => {
    map[instructor.id] = {
      ...instructor,
      totalStudents: instructor.studentCount,
      totalCourses: instructor.courseCount,
      yearsExperience: 10
    };
  });
  return map;
}

// Check if enrolled
export function checkEnrollment(courseId: string) {
  return enrollmentsData.some(e => e.courseId === courseId);
}

// Get lessons for a course - alias for getLessonsByCourse
export function getLessons(courseId: string) {
  return getLessonsByCourse(courseId);
}

// Get lessons by course ID
export function getLessonsByCourse(courseId: string) {
  // Mock lesson data for now - would come from JSON in real app
  return [
    {
      id: "1",
      courseId,
      title: "Introduction to the Course",
      duration: "10:30",
      videoUrl: "",
      order: 1
    },
    {
      id: "2",
      courseId,
      title: "Getting Started",
      duration: "15:45",
      videoUrl: "",
      order: 2
    },
    {
      id: "3",
      courseId,
      title: "Core Concepts",
      duration: "22:15",
      videoUrl: "",
      order: 3
    },
    {
      id: "4",
      courseId,
      title: "Practical Examples",
      duration: "18:30",
      videoUrl: "",
      order: 4
    },
    {
      id: "5",
      courseId,
      title: "Advanced Techniques",
      duration: "25:00",
      videoUrl: "",
      order: 5
    }
  ];
}

// Search courses and instructors
export function search(query: string) {
  const lowerQuery = query.toLowerCase();
  
  const courses = coursesData
    .filter(c => 
      c.title.toLowerCase().includes(lowerQuery) || 
      c.description.toLowerCase().includes(lowerQuery)
    )
    .slice(0, 3)
    .map(course => ({
      ...course,
      totalStudents: course.enrolledCount,
      language: "English",
      featured: course.isFeatured
    }));
    
  const instructors = instructorsData
    .filter(i => 
      i.name.toLowerCase().includes(lowerQuery) || 
      i.expertise.some(e => e.toLowerCase().includes(lowerQuery))
    )
    .slice(0, 2)
    .map(instructor => ({
      ...instructor,
      totalStudents: instructor.studentCount,
      totalCourses: instructor.courseCount,
      yearsExperience: 10
    }));
    
  return { courses, instructors };
}
