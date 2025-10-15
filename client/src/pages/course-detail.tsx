import { useRoute } from "wouter";
import { ArrowLeft, Play, Clock, BarChart, Users, Star, CheckCircle, Globe } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { getCourse, getLessonsByCourse } from "@/lib/data";

export default function CourseDetail() {
  const [, params] = useRoute("/courses/:id");
  const courseId = params?.id || "";

  // Simple - just get the data
  const course = getCourse(courseId);
  const lessons = getLessonsByCourse(courseId);

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }).map((_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${
          i < Math.floor(rating)
            ? "fill-amber-400 text-amber-400"
            : "text-muted-foreground/30"
        }`}
      />
    ));
  };

  if (!course) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="p-12 text-center">
          <h2 className="font-heading font-bold text-2xl mb-2">Course not found</h2>
          <p className="text-muted-foreground mb-6">
            The course you're looking for doesn't exist.
          </p>
          <Link href="/courses">
            <Button data-testid="button-browse-courses">Browse Courses</Button>
          </Link>
        </Card>
      </div>
    );
  }

  const instructor = course.instructor;

  return (
    <div className="min-h-screen">
      <div className="bg-muted/30 py-8">
        <div className="container mx-auto px-6">
          <Link href="/courses">
            <Button variant="ghost" className="mb-6" data-testid="button-back">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Courses
            </Button>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <div className="aspect-video bg-muted rounded-lg overflow-hidden relative group">
                <img
                  src={course.thumbnail}
                  alt={course.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button size="lg" className="h-16 w-16 rounded-full p-0">
                    <Play className="h-8 w-8 ml-1" />
                  </Button>
                </div>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Badge variant="secondary" data-testid="badge-category">
                    {course.categoryId}
                  </Badge>
                  <Badge variant="outline" data-testid="badge-level">
                    {course.level}
                  </Badge>
                  {course.featured && (
                    <Badge variant="default" data-testid="badge-featured">
                      Featured
                    </Badge>
                  )}
                </div>

                <h1 className="font-heading font-bold text-4xl lg:text-5xl mb-4">
                  {course.title}
                </h1>

                <p className="text-xl text-muted-foreground mb-6">
                  {course.description}
                </p>

                <div className="flex flex-wrap items-center gap-6 text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <div className="flex">
                      {renderStars(course.rating)}
                    </div>
                    <span className="font-semibold">{course.rating}</span>
                    <span>({course.totalStudents.toLocaleString()} students)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-5 w-5" />
                    {course.duration}
                  </div>
                  <div className="flex items-center gap-2">
                    <Globe className="h-5 w-5" />
                    {course.language}
                  </div>
                </div>
              </div>

              {instructor && (
                <>
                  <Separator />
                  <Link href={`/instructors/${instructor.id}`}>
                    <div className="flex items-center gap-4 p-4 rounded-lg hover-elevate cursor-pointer">
                      <Avatar className="h-16 w-16">
                        <AvatarImage src={instructor.avatar} />
                        <AvatarFallback>
                          {instructor.name.split(" ").map((n) => n[0]).join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <p className="font-semibold text-lg">{instructor.name}</p>
                        <p className="text-muted-foreground">{instructor.title}</p>
                        <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
                          <span>{instructor.totalStudents.toLocaleString()} students</span>
                          <span>{instructor.totalCourses} courses</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </>
              )}
            </div>

            <div>
              <Card className="p-6 sticky top-6">
                <div className="space-y-6">
                  <div>
                    <div className="text-4xl font-bold text-primary mb-2">
                      ${course.price}
                    </div>
                    {course.originalPrice && (
                      <div className="text-lg text-muted-foreground line-through">
                        ${course.originalPrice}
                      </div>
                    )}
                  </div>

                  <Button className="w-full h-12 text-base" data-testid="button-enroll">
                    Enroll Now
                  </Button>

                  <Separator />

                  <div className="space-y-3">
                    <h3 className="font-semibold">This course includes:</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-primary" />
                        <span>{course.duration} on-demand video</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-primary" />
                        <span>Lifetime access</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-primary" />
                        <span>Certificate of completion</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-primary" />
                        <span>Access on mobile and desktop</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-12">
        <Tabs defaultValue="curriculum" className="space-y-6">
          <TabsList>
            <TabsTrigger value="curriculum" data-testid="tab-curriculum">
              Curriculum
            </TabsTrigger>
            <TabsTrigger value="overview" data-testid="tab-overview">
              Overview
            </TabsTrigger>
            <TabsTrigger value="reviews" data-testid="tab-reviews">
              Reviews
            </TabsTrigger>
          </TabsList>

          <TabsContent value="curriculum" className="space-y-4">
            <h2 className="font-heading font-bold text-2xl mb-4">Course Content</h2>
            {lessons.length === 0 ? (
              <Card className="p-6">
                <p className="text-muted-foreground">No lessons available yet.</p>
              </Card>
            ) : (
              <div className="space-y-3">
                {lessons.map((lesson, index) => (
                  <Card key={lesson.id} className="p-4 hover-elevate">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center font-semibold text-primary">
                          {index + 1}
                        </div>
                        <div>
                          <h4 className="font-semibold">{lesson.title}</h4>
                          <p className="text-sm text-muted-foreground">
                            {lesson.duration}
                          </p>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm" data-testid={`button-preview-${lesson.id}`}>
                        <Play className="h-4 w-4 mr-2" />
                        Preview
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="overview">
            <Card className="p-6">
              <h2 className="font-heading font-bold text-2xl mb-4">What you'll learn</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {course.learningPoints?.map((point: string, index: number) => (
                  <div key={index} className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="reviews">
            <Card className="p-6">
              <div className="text-center py-12">
                <Star className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
                <p className="text-muted-foreground">No reviews yet</p>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
