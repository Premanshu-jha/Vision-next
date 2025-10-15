import { BookOpen, Clock, Award, TrendingUp } from "lucide-react";
import { Link } from "wouter";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { getEnrollments } from "@/lib/data";

export default function MyLearning() {
  // Simple - just get the data
  const enrollments = getEnrollments();

  const inProgressCourses = enrollments.filter((e) => e.progress < 100 && e.progress > 0);
  const notStartedCourses = enrollments.filter((e) => e.progress === 0);
  const completedCourses = enrollments.filter((e) => e.progress === 100);

  return (
    <div className="min-h-screen">
      <div className="bg-muted/30 py-12">
        <div className="container mx-auto px-6">
          <h1 className="font-heading font-bold text-4xl lg:text-5xl mb-4">
            My Learning
          </h1>
          <p className="text-lg text-muted-foreground">
            Track your progress and continue learning
          </p>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <Card className="p-6">
            <BookOpen className="h-8 w-8 mb-3 text-primary" />
            <div className="font-heading font-bold text-3xl mb-1">
              {enrollments.length}
            </div>
            <div className="text-sm text-muted-foreground">Enrolled Courses</div>
          </Card>

          <Card className="p-6">
            <TrendingUp className="h-8 w-8 mb-3 text-chart-2" />
            <div className="font-heading font-bold text-3xl mb-1">
              {inProgressCourses.length}
            </div>
            <div className="text-sm text-muted-foreground">In Progress</div>
          </Card>

          <Card className="p-6">
            <Award className="h-8 w-8 mb-3 text-chart-3" />
            <div className="font-heading font-bold text-3xl mb-1">
              {completedCourses.length}
            </div>
            <div className="text-sm text-muted-foreground">Completed</div>
          </Card>

          <Card className="p-6">
            <Clock className="h-8 w-8 mb-3 text-chart-4" />
            <div className="font-heading font-bold text-3xl mb-1">
              {enrollments.reduce((acc, e) => {
                const hours = e.course?.duration.match(/\d+/)?.[0];
                return acc + (hours ? parseInt(hours) : 0);
              }, 0)}h
            </div>
            <div className="text-sm text-muted-foreground">Total Learning Time</div>
          </Card>
        </div>

        <Tabs defaultValue="in-progress" className="space-y-6">
          <TabsList>
            <TabsTrigger value="in-progress" data-testid="tab-in-progress">
              In Progress ({inProgressCourses.length})
            </TabsTrigger>
            <TabsTrigger value="not-started" data-testid="tab-not-started">
              Not Started ({notStartedCourses.length})
            </TabsTrigger>
            <TabsTrigger value="completed" data-testid="tab-completed">
              Completed ({completedCourses.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="in-progress" className="space-y-4">
            {inProgressCourses.length === 0 ? (
              <Card className="p-12 text-center">
                <p className="text-muted-foreground">No courses in progress</p>
              </Card>
            ) : (
              inProgressCourses.map((enrollment) => (
                <Card key={enrollment.id} className="p-6 hover-elevate">
                  <div className="flex flex-col lg:flex-row gap-6">
                    <img
                      src={enrollment.course?.thumbnail}
                      alt={enrollment.course?.title}
                      className="w-full lg:w-48 h-32 object-cover rounded-md"
                    />
                    <div className="flex-1 space-y-3">
                      <div>
                        <h3 className="font-heading font-semibold text-xl mb-2">
                          {enrollment.course?.title}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          by {enrollment.instructor?.name}
                        </p>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">Progress</span>
                          <span className="font-medium">{enrollment.progress}%</span>
                        </div>
                        <Progress value={enrollment.progress} />
                      </div>
                    </div>
                    <div className="flex lg:flex-col gap-2">
                      <Link href={`/courses/${enrollment.courseId}`} className="flex-1">
                        <Button className="w-full" data-testid={`button-continue-${enrollment.id}`}>
                          Continue Learning
                        </Button>
                      </Link>
                    </div>
                  </div>
                </Card>
              ))
            )}
          </TabsContent>

          <TabsContent value="not-started" className="space-y-4">
            {notStartedCourses.length === 0 ? (
              <Card className="p-12 text-center">
                <p className="text-muted-foreground">No courses to start</p>
              </Card>
            ) : (
              notStartedCourses.map((enrollment) => (
                <Card key={enrollment.id} className="p-6 hover-elevate">
                  <div className="flex flex-col lg:flex-row gap-6">
                    <img
                      src={enrollment.course?.thumbnail}
                      alt={enrollment.course?.title}
                      className="w-full lg:w-48 h-32 object-cover rounded-md"
                    />
                    <div className="flex-1">
                      <h3 className="font-heading font-semibold text-xl mb-2">
                        {enrollment.course?.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        by {enrollment.instructor?.name}
                      </p>
                    </div>
                    <div className="flex lg:flex-col gap-2">
                      <Link href={`/courses/${enrollment.courseId}`} className="flex-1">
                        <Button className="w-full" data-testid={`button-start-${enrollment.id}`}>
                          Start Course
                        </Button>
                      </Link>
                    </div>
                  </div>
                </Card>
              ))
            )}
          </TabsContent>

          <TabsContent value="completed" className="space-y-4">
            {completedCourses.length === 0 ? (
              <Card className="p-12 text-center">
                <p className="text-muted-foreground">No completed courses yet</p>
                <Link href="/courses">
                  <Button variant="outline" className="mt-4" data-testid="button-browse-courses">
                    Browse Courses
                  </Button>
                </Link>
              </Card>
            ) : (
              completedCourses.map((enrollment) => (
                <Card key={enrollment.id} className="p-6 hover-elevate">
                  <div className="flex flex-col lg:flex-row gap-6">
                    <img
                      src={enrollment.course?.thumbnail}
                      alt={enrollment.course?.title}
                      className="w-full lg:w-48 h-32 object-cover rounded-md"
                    />
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="font-heading font-semibold text-xl">
                          {enrollment.course?.title}
                        </h3>
                        <Award className="h-6 w-6 text-amber-500" />
                      </div>
                      <p className="text-sm text-muted-foreground">
                        by {enrollment.instructor?.name}
                      </p>
                      {enrollment.completedAt && (
                        <p className="text-sm text-muted-foreground mt-2">
                          Completed on {new Date(enrollment.completedAt).toLocaleDateString()}
                        </p>
                      )}
                    </div>
                    <div className="flex lg:flex-col gap-2">
                      <Link href={`/courses/${enrollment.courseId}`} className="flex-1">
                        <Button variant="outline" className="w-full" data-testid={`button-review-${enrollment.id}`}>
                          Review Course
                        </Button>
                      </Link>
                    </div>
                  </div>
                </Card>
              ))
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
