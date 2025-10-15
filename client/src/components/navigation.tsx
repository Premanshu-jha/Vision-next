import { Link, useLocation } from "wouter";
import { Search, ShoppingCart, Bell, Menu, GraduationCap, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ThemeToggle } from "./theme-toggle";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { getCourses, getInstructors } from "@/lib/data";
import { useState, useRef, useEffect } from "react";
import { Card } from "@/components/ui/card";

export function Navigation() {
  const [location, navigate] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");
  const [showSearchResults, setShowSearchResults] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  // Simple - just get the data
  const courses = getCourses();
  const instructors = getInstructors();

  // Close search results when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowSearchResults(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Filter results based on search query
  const filteredCourses = courses
    .filter(course =>
      course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.description.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .slice(0, 3);

  const filteredInstructors = instructors
    .filter(instructor =>
      instructor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      instructor.expertise.some(exp => exp.toLowerCase().includes(searchQuery.toLowerCase()))
    )
    .slice(0, 2);

  const hasResults = filteredCourses.length > 0 || filteredInstructors.length > 0;

  function handleSearchChange(e: React.ChangeEvent<HTMLInputElement>) {
    const value = e.target.value;
    setSearchQuery(value);
    setShowSearchResults(value.length > 0);
  }

  function handleCourseClick(courseId: string) {
    navigate(`/courses/${courseId}`);
    setSearchQuery("");
    setShowSearchResults(false);
  }

  function handleInstructorClick(instructorId: string) {
    navigate(`/instructors/${instructorId}`);
    setSearchQuery("");
    setShowSearchResults(false);
  }

  function clearSearch() {
    setSearchQuery("");
    setShowSearchResults(false);
  }

  return (
    <nav className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between gap-6">
          <Link href="/">
            <div className="flex items-center gap-2 cursor-pointer" data-testid="link-home">
              <GraduationCap className="h-8 w-8 text-primary" />
              <span className="font-heading font-bold text-xl hidden sm:inline">
                Vision Next
              </span>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-6 flex-1 max-w-md relative" ref={searchRef}>
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search courses, instructors..."
                className="pl-9 pr-9"
                value={searchQuery}
                onChange={handleSearchChange}
                data-testid="input-search"
              />
              {searchQuery && (
                <button
                  onClick={clearSearch}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  data-testid="button-clear-search"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            {showSearchResults && (
              <Card className="absolute top-full mt-2 w-full max-h-96 overflow-y-auto shadow-lg z-50">
                {!hasResults && searchQuery ? (
                  <div className="p-6 text-center text-muted-foreground">
                    No results found for "{searchQuery}"
                  </div>
                ) : (
                  <div className="p-4 space-y-4">
                    {filteredCourses.length > 0 && (
                      <div>
                        <h3 className="font-semibold text-sm text-muted-foreground mb-2 px-2">COURSES</h3>
                        <div className="space-y-1">
                          {filteredCourses.map(course => (
                            <div
                              key={course.id}
                              onClick={() => handleCourseClick(course.id)}
                              className="flex items-center gap-3 p-2 rounded-md hover-elevate cursor-pointer"
                              data-testid={`search-result-course-${course.id}`}
                            >
                              <img
                                src={course.thumbnail}
                                alt={course.title}
                                className="w-12 h-12 rounded object-cover"
                              />
                              <div className="flex-1 min-w-0">
                                <p className="font-medium text-sm truncate">{course.title}</p>
                                <p className="text-xs text-muted-foreground">${course.price}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {filteredInstructors.length > 0 && (
                      <div>
                        <h3 className="font-semibold text-sm text-muted-foreground mb-2 px-2">INSTRUCTORS</h3>
                        <div className="space-y-1">
                          {filteredInstructors.map(instructor => (
                            <div
                              key={instructor.id}
                              onClick={() => handleInstructorClick(instructor.id)}
                              className="flex items-center gap-3 p-2 rounded-md hover-elevate cursor-pointer"
                              data-testid={`search-result-instructor-${instructor.id}`}
                            >
                              <Avatar className="h-10 w-10">
                                <AvatarImage src={instructor.avatar} />
                                <AvatarFallback>
                                  {instructor.name.split(" ").map(n => n[0]).join("")}
                                </AvatarFallback>
                              </Avatar>
                              <div className="flex-1 min-w-0">
                                <p className="font-medium text-sm">{instructor.name}</p>
                                <p className="text-xs text-muted-foreground truncate">
                                  {instructor.expertise.slice(0, 2).join(", ")}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </Card>
            )}
          </div>

          <div className="flex items-center gap-3">
            <Link href="/courses">
              <Button
                variant={location === "/courses" ? "default" : "ghost"}
                className="hidden lg:flex"
                data-testid="nav-link-courses"
              >
                Courses
              </Button>
            </Link>
            <Link href="/instructors">
              <Button
                variant={location === "/instructors" ? "default" : "ghost"}
                className="hidden lg:flex"
                data-testid="nav-link-instructors"
              >
                Instructors
              </Button>
            </Link>
            <Link href="/live-classes">
              <Button
                variant={location === "/live-classes" ? "default" : "ghost"}
                className="hidden lg:flex"
                data-testid="nav-link-live-classes"
              >
                Live Classes
              </Button>
            </Link>

            <ThemeToggle />

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="relative" data-testid="button-user-menu">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=User" />
                    <AvatarFallback>U</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <Link href="/profile">
                  <DropdownMenuItem className="cursor-pointer" data-testid="menu-item-profile">
                    Profile
                  </DropdownMenuItem>
                </Link>
                <Link href="/my-learning">
                  <DropdownMenuItem className="cursor-pointer" data-testid="menu-item-my-learning">
                    My Learning
                  </DropdownMenuItem>
                </Link>
                <Link href="/settings">
                  <DropdownMenuItem className="cursor-pointer" data-testid="menu-item-settings">
                    Settings
                  </DropdownMenuItem>
                </Link>
                <DropdownMenuSeparator />
                <Link href="/">
                  <DropdownMenuItem className="cursor-pointer text-destructive" data-testid="menu-item-logout">
                    Logout
                  </DropdownMenuItem>
                </Link>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </nav>
  );
}
