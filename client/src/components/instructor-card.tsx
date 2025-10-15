import { Link } from "wouter";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Users, BookOpen, Star } from "lucide-react";
import type { Instructor } from "@shared/schema";

interface InstructorCardProps {
  instructor: Instructor;
}

export function InstructorCard({ instructor }: InstructorCardProps) {
  return (
    <Link href={`/instructors/${instructor.id}`}>
      <Card
        className="group p-6 hover-elevate active-elevate-2 transition-all duration-200 hover:shadow-lg"
        data-testid={`card-instructor-${instructor.id}`}
      >
        <div className="flex flex-col items-center text-center space-y-4">
          <Avatar className="h-24 w-24 border-2 border-primary/20">
            <AvatarImage src={instructor.avatar} alt={instructor.name} />
            <AvatarFallback className="text-2xl">{instructor.name.charAt(0)}</AvatarFallback>
          </Avatar>

          <div className="space-y-2 w-full">
            <h3 className="font-heading font-semibold text-xl">{instructor.name}</h3>
            <p className="text-sm text-muted-foreground line-clamp-2">{instructor.bio}</p>
          </div>

          <div className="flex flex-wrap gap-1.5 justify-center">
            {instructor.expertise.slice(0, 3).map((skill, index) => (
              <Badge key={index} variant="secondary" className="text-xs">
                {skill}
              </Badge>
            ))}
          </div>

          <div className="flex items-center gap-4 text-sm w-full justify-center pt-2">
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <Users className="h-4 w-4" />
              <span>{instructor.studentCount.toLocaleString()}</span>
            </div>
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <BookOpen className="h-4 w-4" />
              <span>{instructor.courseCount}</span>
            </div>
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
              <span>{instructor.rating.toFixed(1)}</span>
            </div>
          </div>
        </div>
      </Card>
    </Link>
  );
}
