// Mock data service - reads from JSON files instead of API
import coursesData from '@/data/courses.json';
import instructorsData from '@/data/instructors.json';
import enrollmentsData from '@/data/enrollments.json';
import liveClassesData from '@/data/live-classes.json';
import categoriesData from '@/data/categories.json';

export const USE_MOCK_DATA = true; // Set to false when your Spring Boot backend is ready

export function getMockData(url: string): any {
  // Parse the URL to determine which data to return
  const path = url.replace('/api/', '');
  
  if (path === 'courses' || path.startsWith('courses?')) {
    return coursesData;
  }
  
  if (path === 'courses/featured') {
    return coursesData.filter(c => c.isFeatured);
  }
  
  if (path.startsWith('courses/')) {
    const id = path.split('/')[1];
    return coursesData.find(c => c.id === id) || null;
  }
  
  if (path === 'instructors' || path.startsWith('instructors?')) {
    return instructorsData;
  }
  
  if (path === 'instructors/top') {
    // Return top 4 instructors
    return instructorsData.slice(0, 4);
  }
  
  if (path === 'instructors/map') {
    // Return instructors as a map keyed by ID
    const map: Record<string, any> = {};
    instructorsData.forEach(instructor => {
      map[instructor.id] = instructor;
    });
    return map;
  }
  
  if (path.startsWith('instructors/')) {
    const id = path.split('/')[1];
    if (path.includes('/courses')) {
      // Get courses by instructor
      return coursesData.filter(c => c.instructorId === id);
    }
    return instructorsData.find(i => i.id === id) || null;
  }
  
  if (path === 'enrollments' || path.startsWith('enrollments?')) {
    // Return enrollments with populated course data
    return enrollmentsData.map(enrollment => ({
      ...enrollment,
      course: coursesData.find(c => c.id === enrollment.courseId)
    }));
  }
  
  if (path.startsWith('enrollments/')) {
    const id = path.split('/')[1];
    return enrollmentsData.find(e => e.id === id) || null;
  }
  
  if (path === 'live-classes' || path.startsWith('live-classes?')) {
    // Return live classes with populated course and instructor data
    return liveClassesData.map(liveClass => {
      const course = coursesData.find(c => c.id === liveClass.courseId);
      const instructor = course ? instructorsData.find(i => i.id === course.instructorId) : null;
      return {
        ...liveClass,
        course,
        instructor
      };
    });
  }
  
  if (path.startsWith('live-classes/')) {
    const id = path.split('/')[1];
    const liveClass = liveClassesData.find(l => l.id === id);
    if (liveClass) {
      const course = coursesData.find(c => c.id === liveClass.courseId);
      const instructor = course ? instructorsData.find(i => i.id === course.instructorId) : null;
      return {
        ...liveClass,
        course,
        instructor
      };
    }
    return null;
  }
  
  if (path === 'categories') {
    return categoriesData;
  }
  
  if (path === 'user') {
    // Return mock user data
    return {
      id: "user1",
      firstName: "John",
      lastName: "Doe",
      email: "john.doe@example.com",
      phone: "+1 234-567-8900",
      bio: "Passionate learner and technology enthusiast",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200",
      socialLinks: {
        linkedin: "https://linkedin.com/in/johndoe",
        twitter: "https://twitter.com/johndoe",
        github: "https://github.com/johndoe",
        website: "https://johndoe.com"
      }
    };
  }
  
  // Default: return empty array
  return [];
}
