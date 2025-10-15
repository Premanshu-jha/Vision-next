import { Link } from "wouter";
import { Star, Users, Clock } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { Course, Instructor } from "@shared/schema";

interface CourseCardProps {
  course: Course;
  instructor?: Instructor;
}

export function CourseCard({ course, instructor }: CourseCardProps) {
  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }).map((_, i) => (
      <Star
        key={i}
        className={`h-3 w-3 ${
          i < Math.floor(rating)
            ? "fill-amber-400 text-amber-400"
            : "text-muted-foreground/30"
        }`}
      />
    ));
  };

  return (
    <Link href={`/courses/${course.id}`}>
      <Card
        className="group overflow-hidden border hover-elevate active-elevate-2 transition-all duration-200 hover:shadow-lg"
        data-testid={`card-course-${course.id}`}
      >
        <div className="relative aspect-video overflow-hidden bg-muted">
          <img
            src={course.thumbnail}
            alt={course.title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          {course.isBestseller && (
            <Badge className="absolute left-3 top-3 bg-amber-500 text-white border-0">
              Bestseller
            </Badge>
          )}
          {course.isNew && (
            <Badge className="absolute left-3 top-3 bg-accent text-accent-foreground border-0">
              New
            </Badge>
          )}
          <Badge
            variant="secondary"
            className="absolute right-3 top-3 backdrop-blur-sm bg-background/80"
          >
            {course.level}
          </Badge>
        </div>

        <div className="p-4 space-y-3">
          <h3 className="font-heading font-semibold text-lg line-clamp-2 leading-tight">
            {course.title}
          </h3>

          {instructor && (
            <div className="flex items-center gap-2">
              <Avatar className="h-6 w-6">
                <AvatarImage src={instructor.avatar} alt={instructor.name} />
                <AvatarFallback>{instructor.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <span className="text-sm text-muted-foreground">{instructor.name}</span>
            </div>
          )}

          <div className="flex items-center gap-3 text-sm">
            <div className="flex items-center gap-1">
              {renderStars(course.rating)}
              <span className="ml-1 font-semibold">{course.rating.toFixed(1)}</span>
              <span className="text-muted-foreground">({course.ratingCount})</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1">
                <Users className="h-3.5 w-3.5" />
                <span>{course.enrolledCount.toLocaleString()}</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" />
                <span>{course.duration}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between pt-1">
            <span className="font-heading font-bold text-2xl">
              ${course.price.toFixed(0)}
            </span>
          </div>
        </div>
      </Card>
    </Link>
  );
}
