import { useRoute, Link } from "wouter";
import { ArrowLeft, Users, BookOpen, Star, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { CourseCard } from "@/components/course-card";
import { getInstructor, getCoursesByInstructor, getInstructorsMap } from "@/lib/data";

export default function InstructorProfile() {
  const [, params] = useRoute("/instructors/:id");
  const instructorId = params?.id || "";

  // Simple - just get the data
  const instructor = getInstructor(instructorId);
  const courses = getCoursesByInstructor(instructorId);
  const instructorsMap = getInstructorsMap();

  if (!instructor) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="p-12 text-center">
          <h2 className="font-heading font-bold text-2xl mb-2">
            Instructor not found
          </h2>
          <p className="text-muted-foreground mb-6">
            The instructor you're looking for doesn't exist.
          </p>
          <Link href="/instructors">
            <Button data-testid="button-browse-instructors">Browse Instructors</Button>
          </Link>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <div className="bg-muted/30 py-8">
        <div className="container mx-auto px-6">
          <Link href="/instructors">
            <Button variant="ghost" className="mb-6" data-testid="button-back">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Instructors
            </Button>
          </Link>

          <div className="flex flex-col md:flex-row gap-8 items-start">
            <Avatar className="h-40 w-40 border-4 border-primary/20">
              <AvatarImage src={instructor.avatar} alt={instructor.name} />
              <AvatarFallback className="text-4xl">
                {instructor.name.split(" ").map((n) => n[0]).join("")}
              </AvatarFallback>
            </Avatar>

            <div className="flex-1 space-y-4">
              <div>
                <h1 className="font-heading font-bold text-4xl mb-2">
                  {instructor.name}
                </h1>
                <p className="text-xl text-muted-foreground">
                  {instructor.title}
                </p>
              </div>

              <p className="text-lg leading-relaxed">{instructor.bio}</p>

              <div className="flex flex-wrap gap-2">
                {instructor.expertise.map((skill) => (
                  <Badge key={skill} variant="secondary" data-testid={`badge-skill-${skill}`}>
                    {skill}
                  </Badge>
                ))}
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4">
                <Card className="p-4 text-center">
                  <Users className="h-6 w-6 mx-auto mb-2 text-primary" />
                  <div className="font-bold text-2xl">{instructor.totalStudents.toLocaleString()}</div>
                  <div className="text-sm text-muted-foreground">Students</div>
                </Card>
                <Card className="p-4 text-center">
                  <BookOpen className="h-6 w-6 mx-auto mb-2 text-chart-2" />
                  <div className="font-bold text-2xl">{instructor.totalCourses}</div>
                  <div className="text-sm text-muted-foreground">Courses</div>
                </Card>
                <Card className="p-4 text-center">
                  <Star className="h-6 w-6 mx-auto mb-2 text-amber-500" />
                  <div className="font-bold text-2xl">{instructor.rating}</div>
                  <div className="text-sm text-muted-foreground">Rating</div>
                </Card>
                <Card className="p-4 text-center">
                  <Award className="h-6 w-6 mx-auto mb-2 text-chart-4" />
                  <div className="font-bold text-2xl">{instructor.yearsExperience}</div>
                  <div className="text-sm text-muted-foreground">Years Exp.</div>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-12">
        <h2 className="font-heading font-bold text-3xl mb-8">
          Courses by {instructor.name.split(" ")[0]}
        </h2>

        {courses.length === 0 ? (
          <Card className="p-12 text-center">
            <p className="text-muted-foreground">
              No courses available from this instructor yet.
            </p>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course) => (
              <CourseCard
                key={course.id}
                course={course}
                instructor={instructorsMap[course.instructorId]}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
