import { ArrowRight, Play, Users, BookOpen, Award } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { CourseCard } from "@/components/course-card";
import { CategoryCard } from "@/components/category-card";
import { InstructorCard } from "@/components/instructor-card";
import { Card } from "@/components/ui/card";
import { getFeaturedCourses, getCategories, getTopInstructors, getInstructorsMap } from "@/lib/data";

export default function Home() {
  // Just get the data directly from JSON files
  const featuredCourses = getFeaturedCourses();
  const categories = getCategories();
  const topInstructors = getTopInstructors();
  const instructorsMap = getInstructorsMap();

  return (
    <div className="min-h-screen">
      <section className="relative bg-gradient-to-br from-primary/10 via-background to-secondary/10 py-20 lg:py-32">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h1 className="font-heading font-bold text-5xl lg:text-7xl leading-tight">
              Learn from{" "}
              <span className="text-primary">Global Experts</span>
            </h1>
            <p className="text-xl lg:text-2xl text-muted-foreground leading-relaxed">
              Access thousands of courses, connect with world-class instructors,
              and advance your skills with live and recorded classes.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/courses">
                <Button size="lg" className="h-12 px-8 font-semibold text-base" data-testid="button-explore-courses">
                  Explore Courses
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Button
                size="lg"
                variant="outline"
                className="h-12 px-8 font-semibold text-base"
                data-testid="button-become-instructor"
              >
                <Play className="mr-2 h-5 w-5" />
                Become Instructor
              </Button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8">
              <Card className="p-6 text-center">
                <Users className="h-8 w-8 mx-auto mb-2 text-primary" />
                <div className="font-heading font-bold text-3xl">50,000+</div>
                <div className="text-sm text-muted-foreground">Active Students</div>
              </Card>
              <Card className="p-6 text-center">
                <BookOpen className="h-8 w-8 mx-auto mb-2 text-primary" />
                <div className="font-heading font-bold text-3xl">2,000+</div>
                <div className="text-sm text-muted-foreground">Quality Courses</div>
              </Card>
              <Card className="p-6 text-center">
                <Award className="h-8 w-8 mx-auto mb-2 text-primary" />
                <div className="font-heading font-bold text-3xl">500+</div>
                <div className="text-sm text-muted-foreground">Expert Faculty</div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="font-heading font-bold text-3xl lg:text-4xl">
                Featured Courses
              </h2>
              <p className="text-muted-foreground mt-2">
                Start learning with our most popular courses
              </p>
            </div>
            <Link href="/courses">
              <Button variant="outline" data-testid="button-view-all-courses">
                View All
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {featuredCourses.slice(0, 4).map((course) => (
              <CourseCard
                key={course.id}
                course={course}
                instructor={instructorsMap[course.instructorId]}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="font-heading font-bold text-3xl lg:text-4xl">
              Browse by Category
            </h2>
            <p className="text-muted-foreground mt-2">
              Find the perfect course for your learning goals
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
            {categories.slice(0, 6).map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="font-heading font-bold text-3xl lg:text-4xl">
                Top Instructors
              </h2>
              <p className="text-muted-foreground mt-2">
                Learn from the best in the industry
              </p>
            </div>
            <Link href="/instructors">
              <Button variant="outline" data-testid="button-view-all-instructors">
                View All
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {topInstructors.slice(0, 4).map((instructor) => (
              <InstructorCard key={instructor.id} instructor={instructor} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-gradient-to-br from-primary to-secondary text-white">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="font-heading font-bold text-4xl lg:text-5xl">
              Ready to Start Learning?
            </h2>
            <p className="text-xl text-white/90">
              Join thousands of students already learning on Vision Next Learning
            </p>
            <Link href="/courses">
              <Button
                size="lg"
                variant="secondary"
                className="h-12 px-8 font-semibold text-base"
                data-testid="button-start-learning"
              >
                Start Learning Today
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
