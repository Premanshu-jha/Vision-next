// server/index.ts
import express2 from "express";

// server/routes.ts
import { createServer } from "http";

// server/storage.ts
import { randomUUID } from "crypto";
var MemStorage = class {
  users;
  courses;
  instructors;
  categories;
  lessons;
  enrollments;
  liveClasses;
  constructor() {
    this.users = /* @__PURE__ */ new Map();
    this.courses = /* @__PURE__ */ new Map();
    this.instructors = /* @__PURE__ */ new Map();
    this.categories = /* @__PURE__ */ new Map();
    this.lessons = /* @__PURE__ */ new Map();
    this.enrollments = /* @__PURE__ */ new Map();
    this.liveClasses = /* @__PURE__ */ new Map();
    this.seedData();
  }
  seedData() {
    const categories = [
      { name: "Web Development", icon: "Code", courseCount: 120 },
      { name: "Design", icon: "Palette", courseCount: 85 },
      { name: "Business", icon: "Briefcase", courseCount: 95 },
      { name: "Marketing", icon: "LineChart", courseCount: 67 },
      { name: "Photography", icon: "Camera", courseCount: 43 },
      { name: "Music", icon: "Music", courseCount: 38 },
      { name: "Health & Fitness", icon: "Heart", courseCount: 52 },
      { name: "Data Science", icon: "Cpu", courseCount: 76 }
    ];
    categories.forEach((cat) => {
      const id = randomUUID();
      this.categories.set(id, {
        id,
        ...cat,
        courseCount: cat.courseCount ?? 0
      });
    });
    const instructors = [
      {
        name: "Dr. Sarah Chen",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=sarah",
        bio: "Full-stack developer with 15 years of experience in building scalable web applications and teaching programming.",
        expertise: ["JavaScript", "React", "Node.js", "TypeScript"],
        studentCount: 45e3,
        courseCount: 12,
        rating: 4.8
      },
      {
        name: "Mark Rodriguez",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=mark",
        bio: "Award-winning UX/UI designer passionate about creating beautiful, user-centered digital experiences.",
        expertise: ["UI Design", "Figma", "User Research", "Prototyping"],
        studentCount: 32e3,
        courseCount: 8,
        rating: 4.9
      },
      {
        name: "Prof. James Wilson",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=james",
        bio: "Business strategist and entrepreneur who has helped launch over 50 successful startups.",
        expertise: ["Business Strategy", "Entrepreneurship", "Marketing", "Leadership"],
        studentCount: 28e3,
        courseCount: 10,
        rating: 4.7
      },
      {
        name: "Emma Thompson",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=emma",
        bio: "Data scientist and AI researcher specializing in machine learning and predictive analytics.",
        expertise: ["Python", "Machine Learning", "Data Analysis", "AI"],
        studentCount: 38e3,
        courseCount: 9,
        rating: 4.9
      }
    ];
    instructors.forEach((inst) => {
      const id = randomUUID();
      this.instructors.set(id, {
        id,
        ...inst,
        studentCount: inst.studentCount ?? 0,
        courseCount: inst.courseCount ?? 0,
        rating: inst.rating ?? 0
      });
    });
    const categoryIds = Array.from(this.categories.keys());
    const instructorIds = Array.from(this.instructors.keys());
    const courses = [
      {
        title: "Complete Web Development Bootcamp",
        description: "Learn web development from scratch with HTML, CSS, JavaScript, React, Node.js and more. Build real-world projects and launch your career.",
        thumbnail: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=80",
        instructorId: instructorIds[0],
        categoryId: categoryIds[0],
        price: 89,
        rating: 4.8,
        ratingCount: 12453,
        enrolledCount: 45230,
        duration: "42 hours",
        level: "Beginner",
        isBestseller: true,
        isNew: false,
        isFeatured: true,
        learningPoints: [
          "Build responsive websites with HTML5 and CSS3",
          "Master JavaScript ES6+ and modern frameworks",
          "Create full-stack applications with React and Node.js",
          "Deploy applications to production",
          "Work with databases and APIs",
          "Understand web security best practices"
        ],
        requirements: [
          "No programming experience needed",
          "A computer with internet connection",
          "Desire to learn and practice coding"
        ]
      },
      {
        title: "UI/UX Design Masterclass",
        description: "Master the art of user interface and user experience design. Learn Figma, design thinking, prototyping, and create stunning digital products.",
        thumbnail: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80",
        instructorId: instructorIds[1],
        categoryId: categoryIds[1],
        price: 79,
        rating: 4.9,
        ratingCount: 8932,
        enrolledCount: 32100,
        duration: "28 hours",
        level: "Intermediate",
        isBestseller: false,
        isNew: true,
        isFeatured: true,
        learningPoints: [
          "Master Figma for professional design work",
          "Apply design thinking methodologies",
          "Create user personas and journey maps",
          "Design responsive interfaces for web and mobile",
          "Build interactive prototypes",
          "Conduct user research and testing"
        ],
        requirements: [
          "Basic understanding of design concepts",
          "Figma account (free version works)",
          "Creative mindset and attention to detail"
        ]
      },
      {
        title: "Business Strategy & Entrepreneurship",
        description: "Learn how to build and scale a successful business. From ideation to execution, this course covers everything you need to become an entrepreneur.",
        thumbnail: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80",
        instructorId: instructorIds[2],
        categoryId: categoryIds[2],
        price: 119,
        rating: 4.7,
        ratingCount: 6234,
        enrolledCount: 18500,
        duration: "35 hours",
        level: "Advanced",
        isBestseller: true,
        isNew: false,
        isFeatured: true,
        learningPoints: [
          "Develop winning business strategies",
          "Create comprehensive business plans",
          "Master financial planning and forecasting",
          "Build and lead high-performing teams",
          "Raise funding and manage investors",
          "Scale your business sustainably"
        ],
        requirements: [
          "Interest in entrepreneurship",
          "Basic business knowledge helpful but not required",
          "Willingness to think critically about business challenges"
        ]
      },
      {
        title: "Data Science with Python",
        description: "Master data science and machine learning with Python. Learn pandas, NumPy, scikit-learn, and build real-world ML models.",
        thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
        instructorId: instructorIds[3],
        categoryId: categoryIds[7],
        price: 99,
        rating: 4.9,
        ratingCount: 15678,
        enrolledCount: 38200,
        duration: "48 hours",
        level: "Intermediate",
        isBestseller: true,
        isNew: false,
        isFeatured: true,
        learningPoints: [
          "Master Python for data analysis",
          "Work with pandas and NumPy",
          "Build machine learning models",
          "Visualize data with matplotlib and seaborn",
          "Deploy ML models to production",
          "Work on real-world data projects"
        ],
        requirements: [
          "Basic Python knowledge recommended",
          "Understanding of basic statistics",
          "Computer with Python installed"
        ]
      },
      {
        title: "Digital Marketing Fundamentals",
        description: "Master digital marketing strategies including SEO, social media marketing, content marketing, and analytics.",
        thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
        instructorId: instructorIds[2],
        categoryId: categoryIds[3],
        price: 69,
        rating: 4.6,
        ratingCount: 5432,
        enrolledCount: 21300,
        duration: "24 hours",
        level: "Beginner",
        isBestseller: false,
        isNew: true,
        isFeatured: false,
        learningPoints: [
          "Master SEO and content marketing",
          "Run effective social media campaigns",
          "Use Google Analytics for insights",
          "Create email marketing campaigns",
          "Understand paid advertising (PPC)",
          "Build a comprehensive marketing strategy"
        ],
        requirements: [
          "No prior marketing experience needed",
          "Basic internet and social media familiarity",
          "Willingness to learn and experiment"
        ]
      },
      {
        title: "Advanced React Development",
        description: "Take your React skills to the next level with advanced patterns, performance optimization, and modern tooling.",
        thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80",
        instructorId: instructorIds[0],
        categoryId: categoryIds[0],
        price: 94,
        rating: 4.8,
        ratingCount: 7821,
        enrolledCount: 25600,
        duration: "32 hours",
        level: "Advanced",
        isBestseller: false,
        isNew: true,
        isFeatured: true,
        learningPoints: [
          "Master React hooks and context",
          "Build custom hooks and components",
          "Optimize performance with React",
          "Use advanced state management",
          "Test React applications thoroughly",
          "Deploy scalable React apps"
        ],
        requirements: [
          "Solid understanding of React basics",
          "JavaScript ES6+ proficiency",
          "Experience building React applications"
        ]
      }
    ];
    courses.forEach((course) => {
      const id = randomUUID();
      this.courses.set(id, {
        id,
        ...course,
        price: course.price ?? 0,
        rating: course.rating ?? 0,
        ratingCount: course.ratingCount ?? 0,
        enrolledCount: course.enrolledCount ?? 0,
        isBestseller: course.isBestseller ?? false,
        isNew: course.isNew ?? false,
        isFeatured: course.isFeatured ?? false
      });
    });
    const courseIds = Array.from(this.courses.keys());
    courseIds.forEach((courseId, index) => {
      const lessons = [
        {
          courseId,
          title: "Introduction and Course Overview",
          duration: "12:34",
          videoUrl: "",
          isPreview: true,
          order: 1
        },
        {
          courseId,
          title: "Getting Started with the Basics",
          duration: "18:45",
          videoUrl: "",
          isPreview: index < 2,
          order: 2
        },
        {
          courseId,
          title: "Core Concepts Explained",
          duration: "25:12",
          videoUrl: "",
          isPreview: false,
          order: 3
        },
        {
          courseId,
          title: "Practical Examples and Use Cases",
          duration: "32:18",
          videoUrl: "",
          isPreview: false,
          order: 4
        },
        {
          courseId,
          title: "Advanced Techniques",
          duration: "28:45",
          videoUrl: "",
          isPreview: false,
          order: 5
        },
        {
          courseId,
          title: "Best Practices and Patterns",
          duration: "22:30",
          videoUrl: "",
          isPreview: false,
          order: 6
        },
        {
          courseId,
          title: "Real-World Project Setup",
          duration: "35:20",
          videoUrl: "",
          isPreview: false,
          order: 7
        },
        {
          courseId,
          title: "Building the Project",
          duration: "45:15",
          videoUrl: "",
          isPreview: false,
          order: 8
        },
        {
          courseId,
          title: "Testing and Debugging",
          duration: "24:50",
          videoUrl: "",
          isPreview: false,
          order: 9
        },
        {
          courseId,
          title: "Deployment and Next Steps",
          duration: "20:15",
          videoUrl: "",
          isPreview: false,
          order: 10
        }
      ];
      lessons.forEach((lesson) => {
        const id = randomUUID();
        this.lessons.set(id, {
          id,
          ...lesson,
          videoUrl: lesson.videoUrl ?? null,
          isPreview: lesson.isPreview ?? false
        });
      });
    });
    const liveClasses = [
      {
        courseId: courseIds[0],
        title: "Build a Real-Time Chat Application",
        description: "Join us for a live coding session where we'll build a real-time chat app using WebSockets and React.",
        scheduledAt: new Date(Date.now() + 2 * 24 * 60 * 60 * 1e3),
        duration: "2 hours",
        meetingUrl: "",
        maxParticipants: 100,
        currentParticipants: 67
      },
      {
        courseId: courseIds[1],
        title: "Design System Workshop",
        description: "Learn how to create and maintain a comprehensive design system for your organization.",
        scheduledAt: new Date(Date.now() + 5 * 24 * 60 * 60 * 1e3),
        duration: "1.5 hours",
        meetingUrl: "",
        maxParticipants: 80,
        currentParticipants: 45
      },
      {
        courseId: courseIds[3],
        title: "Machine Learning Q&A Session",
        description: "Bring your ML questions and get them answered by an expert. We'll also discuss recent developments in AI.",
        scheduledAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1e3),
        duration: "1 hour",
        meetingUrl: "",
        maxParticipants: 150,
        currentParticipants: 98
      }
    ];
    liveClasses.forEach((lc) => {
      const id = randomUUID();
      this.liveClasses.set(id, {
        id,
        ...lc,
        meetingUrl: lc.meetingUrl ?? null,
        maxParticipants: lc.maxParticipants ?? 100,
        currentParticipants: lc.currentParticipants ?? 0
      });
    });
  }
  async getUser(id) {
    return this.users.get(id);
  }
  async getUserByUsername(username) {
    return Array.from(this.users.values()).find(
      (user) => user.username === username
    );
  }
  async createUser(insertUser) {
    const id = randomUUID();
    const user = {
      id,
      ...insertUser,
      avatar: insertUser.avatar ?? null
    };
    this.users.set(id, user);
    return user;
  }
  async getCourses() {
    return Array.from(this.courses.values());
  }
  async getCourse(id) {
    return this.courses.get(id);
  }
  async getFeaturedCourses() {
    return Array.from(this.courses.values()).filter((c) => c.isFeatured);
  }
  async getCoursesByInstructor(instructorId) {
    return Array.from(this.courses.values()).filter(
      (c) => c.instructorId === instructorId
    );
  }
  async createCourse(insertCourse) {
    const id = randomUUID();
    const course = {
      id,
      ...insertCourse,
      price: insertCourse.price ?? 0,
      rating: insertCourse.rating ?? 0,
      ratingCount: insertCourse.ratingCount ?? 0,
      enrolledCount: insertCourse.enrolledCount ?? 0,
      isBestseller: insertCourse.isBestseller ?? false,
      isNew: insertCourse.isNew ?? false,
      isFeatured: insertCourse.isFeatured ?? false
    };
    this.courses.set(id, course);
    return course;
  }
  async getInstructors() {
    return Array.from(this.instructors.values());
  }
  async getInstructor(id) {
    return this.instructors.get(id);
  }
  async getTopInstructors() {
    return Array.from(this.instructors.values()).sort((a, b) => b.rating - a.rating).slice(0, 8);
  }
  async createInstructor(insertInstructor) {
    const id = randomUUID();
    const instructor = {
      id,
      ...insertInstructor,
      studentCount: insertInstructor.studentCount ?? 0,
      courseCount: insertInstructor.courseCount ?? 0,
      rating: insertInstructor.rating ?? 0
    };
    this.instructors.set(id, instructor);
    return instructor;
  }
  async getCategories() {
    return Array.from(this.categories.values());
  }
  async getCategory(id) {
    return this.categories.get(id);
  }
  async createCategory(insertCategory) {
    const id = randomUUID();
    const category = {
      id,
      ...insertCategory,
      courseCount: insertCategory.courseCount ?? 0
    };
    this.categories.set(id, category);
    return category;
  }
  async getLessonsByCourse(courseId) {
    return Array.from(this.lessons.values()).filter((l) => l.courseId === courseId).sort((a, b) => a.order - b.order);
  }
  async createLesson(insertLesson) {
    const id = randomUUID();
    const lesson = {
      id,
      ...insertLesson,
      videoUrl: insertLesson.videoUrl ?? null,
      isPreview: insertLesson.isPreview ?? false
    };
    this.lessons.set(id, lesson);
    return lesson;
  }
  async getEnrollments(userId) {
    return Array.from(this.enrollments.values()).filter(
      (e) => e.userId === userId
    );
  }
  async getEnrollment(userId, courseId) {
    return Array.from(this.enrollments.values()).find(
      (e) => e.userId === userId && e.courseId === courseId
    );
  }
  async createEnrollment(insertEnrollment) {
    const id = randomUUID();
    const enrollment = {
      id,
      ...insertEnrollment,
      progress: insertEnrollment.progress ?? 0,
      enrolledAt: insertEnrollment.enrolledAt ?? /* @__PURE__ */ new Date(),
      lastAccessedAt: insertEnrollment.lastAccessedAt ?? null
    };
    this.enrollments.set(id, enrollment);
    return enrollment;
  }
  async getLiveClasses() {
    return Array.from(this.liveClasses.values());
  }
  async createLiveClass(insertLiveClass) {
    const id = randomUUID();
    const liveClass = {
      id,
      ...insertLiveClass,
      meetingUrl: insertLiveClass.meetingUrl ?? null,
      maxParticipants: insertLiveClass.maxParticipants ?? 100,
      currentParticipants: insertLiveClass.currentParticipants ?? 0
    };
    this.liveClasses.set(id, liveClass);
    return liveClass;
  }
};
var storage = new MemStorage();

// server/routes.ts
async function registerRoutes(app2) {
  app2.get("/api/courses", async (_req, res) => {
    try {
      const courses = await storage.getCourses();
      res.json(courses);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch courses" });
    }
  });
  app2.get("/api/courses/featured", async (_req, res) => {
    try {
      const courses = await storage.getFeaturedCourses();
      res.json(courses);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch featured courses" });
    }
  });
  app2.get("/api/courses/by-instructor/:instructorId", async (req, res) => {
    try {
      const courses = await storage.getCoursesByInstructor(req.params.instructorId);
      res.json(courses);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch instructor courses" });
    }
  });
  app2.get("/api/courses/:id", async (req, res) => {
    try {
      const course = await storage.getCourse(req.params.id);
      if (!course) {
        return res.status(404).json({ error: "Course not found" });
      }
      res.json(course);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch course" });
    }
  });
  app2.get("/api/instructors", async (_req, res) => {
    try {
      const instructors = await storage.getInstructors();
      res.json(instructors);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch instructors" });
    }
  });
  app2.get("/api/instructors/top", async (_req, res) => {
    try {
      const instructors = await storage.getTopInstructors();
      res.json(instructors);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch top instructors" });
    }
  });
  app2.get("/api/instructors/map", async (_req, res) => {
    try {
      const instructors = await storage.getInstructors();
      const map = instructors.reduce((acc, instructor) => {
        acc[instructor.id] = instructor;
        return acc;
      }, {});
      res.json(map);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch instructors map" });
    }
  });
  app2.get("/api/instructors/:id", async (req, res) => {
    try {
      const instructor = await storage.getInstructor(req.params.id);
      if (!instructor) {
        return res.status(404).json({ error: "Instructor not found" });
      }
      res.json(instructor);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch instructor" });
    }
  });
  app2.get("/api/categories", async (_req, res) => {
    try {
      const categories = await storage.getCategories();
      res.json(categories);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch categories" });
    }
  });
  app2.get("/api/lessons/:courseId", async (req, res) => {
    try {
      const lessons = await storage.getLessonsByCourse(req.params.courseId);
      res.json(lessons);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch lessons" });
    }
  });
  app2.get("/api/enrollments", async (req, res) => {
    try {
      const userId = "demo-user-123";
      const enrollments = await storage.getEnrollments(userId);
      const enrichedEnrollments = await Promise.all(
        enrollments.map(async (enrollment) => {
          const course = await storage.getCourse(enrollment.courseId);
          const instructor = course ? await storage.getInstructor(course.instructorId) : void 0;
          return {
            ...enrollment,
            course,
            instructor
          };
        })
      );
      res.json(enrichedEnrollments);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch enrollments" });
    }
  });
  app2.get("/api/enrollments/check/:courseId", async (req, res) => {
    try {
      const userId = "demo-user-123";
      const enrollment = await storage.getEnrollment(userId, req.params.courseId);
      res.json(!!enrollment);
    } catch (error) {
      res.status(500).json({ error: "Failed to check enrollment" });
    }
  });
  app2.post("/api/enrollments", async (req, res) => {
    try {
      const userId = "demo-user-123";
      const { courseId } = req.body;
      if (!courseId) {
        return res.status(400).json({ error: "Course ID is required" });
      }
      const existingEnrollment = await storage.getEnrollment(userId, courseId);
      if (existingEnrollment) {
        return res.status(400).json({ error: "Already enrolled in this course" });
      }
      const course = await storage.getCourse(courseId);
      if (!course) {
        return res.status(404).json({ error: "Course not found" });
      }
      const enrollment = await storage.createEnrollment({
        userId,
        courseId
      });
      res.json(enrollment);
    } catch (error) {
      res.status(500).json({ error: "Failed to create enrollment" });
    }
  });
  app2.get("/api/live-classes", async (_req, res) => {
    try {
      const liveClasses = await storage.getLiveClasses();
      const enrichedClasses = await Promise.all(
        liveClasses.map(async (liveClass) => {
          const course = await storage.getCourse(liveClass.courseId);
          const instructor = course ? await storage.getInstructor(course.instructorId) : void 0;
          return {
            ...liveClass,
            course,
            instructor
          };
        })
      );
      res.json(enrichedClasses);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch live classes" });
    }
  });
  const httpServer = createServer(app2);
  return httpServer;
}

// server/vite.ts
import express from "express";
import fs from "fs";
import path2 from "path";
import { createServer as createViteServer, createLogger } from "vite";

// vite.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import runtimeErrorOverlay from "@replit/vite-plugin-runtime-error-modal";
var vite_config_default = defineConfig({
  plugins: [
    react(),
    runtimeErrorOverlay(),
    ...process.env.NODE_ENV !== "production" && process.env.REPL_ID !== void 0 ? [
      await import("@replit/vite-plugin-cartographer").then(
        (m) => m.cartographer()
      ),
      await import("@replit/vite-plugin-dev-banner").then(
        (m) => m.devBanner()
      )
    ] : []
  ],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "client", "src"),
      "@shared": path.resolve(import.meta.dirname, "shared"),
      "@assets": path.resolve(import.meta.dirname, "attached_assets")
    }
  },
  root: path.resolve(import.meta.dirname, "client"),
  build: {
    outDir: path.resolve(import.meta.dirname, "dist/public"),
    emptyOutDir: true
  },
  server: {
    fs: {
      strict: true,
      deny: ["**/.*"]
    }
  }
});

// server/vite.ts
import { nanoid } from "nanoid";
var viteLogger = createLogger();
function log(message, source = "express") {
  const formattedTime = (/* @__PURE__ */ new Date()).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true
  });
  console.log(`${formattedTime} [${source}] ${message}`);
}
async function setupVite(app2, server) {
  const serverOptions = {
    middlewareMode: true,
    hmr: { server },
    allowedHosts: true
  };
  const vite = await createViteServer({
    ...vite_config_default,
    configFile: false,
    customLogger: {
      ...viteLogger,
      error: (msg, options) => {
        viteLogger.error(msg, options);
        process.exit(1);
      }
    },
    server: serverOptions,
    appType: "custom"
  });
  app2.use(vite.middlewares);
  app2.use("*", async (req, res, next) => {
    const url = req.originalUrl;
    try {
      const clientTemplate = path2.resolve(
        import.meta.dirname,
        "..",
        "client",
        "index.html"
      );
      let template = await fs.promises.readFile(clientTemplate, "utf-8");
      template = template.replace(
        `src="/src/main.tsx"`,
        `src="/src/main.tsx?v=${nanoid()}"`
      );
      const page = await vite.transformIndexHtml(url, template);
      res.status(200).set({ "Content-Type": "text/html" }).end(page);
    } catch (e) {
      vite.ssrFixStacktrace(e);
      next(e);
    }
  });
}
function serveStatic(app2) {
  const distPath = path2.resolve(import.meta.dirname, "public");
  if (!fs.existsSync(distPath)) {
    throw new Error(
      `Could not find the build directory: ${distPath}, make sure to build the client first`
    );
  }
  app2.use(express.static(distPath));
  app2.use("*", (_req, res) => {
    res.sendFile(path2.resolve(distPath, "index.html"));
  });
}

// server/index.ts
var app = express2();
app.use(express2.json());
app.use(express2.urlencoded({ extended: false }));
app.use((req, res, next) => {
  const start = Date.now();
  const path3 = req.path;
  let capturedJsonResponse = void 0;
  const originalResJson = res.json;
  res.json = function(bodyJson, ...args) {
    capturedJsonResponse = bodyJson;
    return originalResJson.apply(res, [bodyJson, ...args]);
  };
  res.on("finish", () => {
    const duration = Date.now() - start;
    if (path3.startsWith("/api")) {
      let logLine = `${req.method} ${path3} ${res.statusCode} in ${duration}ms`;
      if (capturedJsonResponse) {
        logLine += ` :: ${JSON.stringify(capturedJsonResponse)}`;
      }
      if (logLine.length > 80) {
        logLine = logLine.slice(0, 79) + "\u2026";
      }
      log(logLine);
    }
  });
  next();
});
(async () => {
  const server = await registerRoutes(app);
  app.use((err, _req, res, _next) => {
    const status = err.status || err.statusCode || 500;
    const message = err.message || "Internal Server Error";
    res.status(status).json({ message });
    throw err;
  });
  if (app.get("env") === "development") {
    await setupVite(app, server);
  } else {
    serveStatic(app);
  }
  const port = parseInt(process.env.PORT || "5000", 10);
  server.listen({
    port,
    host: "0.0.0.0",
    reusePort: true
  }, () => {
    log(`serving on port ${port}`);
  });
})();
