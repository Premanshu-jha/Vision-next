import { Calendar, Clock, Users, Video } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Link } from "wouter";
import { getLiveClasses } from "@/lib/data";

export default function LiveClasses() {
  // Simple - just get the data
  const liveClasses = getLiveClasses();

  const upcomingClasses = liveClasses.filter(
    (lc) => new Date(lc.scheduledAt) > new Date()
  );

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    }).format(new Date(date));
  };

  const formatTime = (date: Date) => {
    return new Intl.DateTimeFormat("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    }).format(new Date(date));
  };

  const isLiveSoon = (date: Date) => {
    const now = new Date();
    const scheduledTime = new Date(date);
    const diffInMinutes = (scheduledTime.getTime() - now.getTime()) / (1000 * 60);
    return diffInMinutes > 0 && diffInMinutes <= 30;
  };

  return (
    <div className="min-h-screen">
      <div className="bg-muted/30 py-12">
        <div className="container mx-auto px-6">
          <div className="flex items-center gap-3 mb-4">
            <h1 className="font-heading font-bold text-4xl lg:text-5xl">
              Live Classes
            </h1>
            <span className="flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-3 w-3 rounded-full bg-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-accent"></span>
            </span>
          </div>
          <p className="text-lg text-muted-foreground">
            Join live interactive sessions with expert instructors
          </p>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        {upcomingClasses.length === 0 ? (
          <Card className="p-12 text-center">
            <Video className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
            <h3 className="font-heading font-semibold text-xl mb-2">
              No upcoming live classes
            </h3>
            <p className="text-muted-foreground mb-6">
              Check back soon for new live sessions
            </p>
            <Link href="/courses">
              <Button data-testid="button-browse-courses">Browse Courses</Button>
            </Link>
          </Card>
        ) : (
          <div className="space-y-6">
            {upcomingClasses.map((liveClass) => (
              <Card key={liveClass.id} className="p-6 hover-elevate">
                <div className="flex flex-col lg:flex-row gap-6">
                  <div className="flex-1 space-y-4">
                    <div className="flex items-start justify-between gap-4">
                      <div className="space-y-2">
                        <div className="flex items-center gap-3">
                          <h3 className="font-heading font-semibold text-2xl">
                            {liveClass.course?.title}
                          </h3>
                          {isLiveSoon(new Date(liveClass.scheduledAt)) && (
                            <Badge variant="destructive" className="animate-pulse" data-testid="badge-live-soon">
                              Live Soon
                            </Badge>
                          )}
                        </div>
                        <p className="text-muted-foreground">
                          {liveClass.topic}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        {formatDate(new Date(liveClass.scheduledAt))}
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4" />
                        {formatTime(new Date(liveClass.scheduledAt))} ({liveClass.duration}min)
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="h-4 w-4" />
                        {liveClass.maxParticipants} max participants
                      </div>
                    </div>

                    {liveClass.instructor && (
                      <div className="flex items-center gap-3 pt-2">
                        <Avatar className="h-10 w-10">
                          <AvatarImage src={liveClass.instructor.avatar} />
                          <AvatarFallback>
                            {liveClass.instructor.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">{liveClass.instructor.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {liveClass.instructor.title}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col justify-between lg:w-48">
                    <div className="lg:text-right mb-4 lg:mb-0">
                      <Badge variant="outline" data-testid={`badge-status-${liveClass.id}`}>
                        {liveClass.status}
                      </Badge>
                    </div>
                    <Button
                      className="w-full"
                      disabled={liveClass.status !== "scheduled"}
                      data-testid={`button-join-${liveClass.id}`}
                    >
                      <Video className="mr-2 h-4 w-4" />
                      {isLiveSoon(new Date(liveClass.scheduledAt)) ? "Join Now" : "Register"}
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
