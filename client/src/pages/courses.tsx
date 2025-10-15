import { useState } from "react";
import { Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CourseCard } from "@/components/course-card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Card } from "@/components/ui/card";
import { getCourses, getCategories, getInstructorsMap } from "@/lib/data";

export default function Courses() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedLevel, setSelectedLevel] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("relevance");
  const [showFilters, setShowFilters] = useState(false);

  // Simple - just get the data
  const courses = getCourses();
  const categories = getCategories();
  const instructorsMap = getInstructorsMap();

  const filteredCourses = courses.filter((course) => {
    if (selectedCategory !== "all" && course.categoryId !== selectedCategory) {
      return false;
    }
    if (selectedLevel !== "all" && course.level !== selectedLevel) {
      return false;
    }
    return true;
  });

  const sortedCourses = filteredCourses.sort((a, b) => {
    switch (sortBy) {
      case "newest":
        return 0;
      case "highest-rated":
        return b.rating - a.rating;
      case "price-low":
        return a.price - b.price;
      case "price-high":
        return b.price - a.price;
      default:
        return 0;
    }
  });

  return (
    <div className="min-h-screen">
      <div className="bg-muted/30 py-12">
        <div className="container mx-auto px-6">
          <h1 className="font-heading font-bold text-4xl lg:text-5xl mb-4">
            Explore Courses
          </h1>
          <p className="text-lg text-muted-foreground">
            Browse our extensive catalog of courses
          </p>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          <aside
            className={`lg:w-64 space-y-6 ${showFilters ? "block" : "hidden lg:block"}`}
          >
            <Card className="p-6">
              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold mb-4">Category</h3>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="all-categories"
                        checked={selectedCategory === "all"}
                        onCheckedChange={() => setSelectedCategory("all")}
                        data-testid="checkbox-category-all"
                      />
                      <Label htmlFor="all-categories" className="cursor-pointer">
                        All Categories
                      </Label>
                    </div>
                    {categories.map((category) => (
                      <div key={category.id} className="flex items-center space-x-2">
                        <Checkbox
                          id={category.id}
                          checked={selectedCategory === category.id}
                          onCheckedChange={() => setSelectedCategory(category.id)}
                          data-testid={`checkbox-category-${category.id}`}
                        />
                        <Label htmlFor={category.id} className="cursor-pointer">
                          {category.name}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                <Separator />

                <div>
                  <h3 className="font-semibold mb-4">Level</h3>
                  <div className="space-y-2">
                    {["all", "Beginner", "Intermediate", "Advanced"].map((level) => (
                      <div key={level} className="flex items-center space-x-2">
                        <Checkbox
                          id={level}
                          checked={selectedLevel === level}
                          onCheckedChange={() => setSelectedLevel(level)}
                          data-testid={`checkbox-level-${level}`}
                        />
                        <Label htmlFor={level} className="cursor-pointer">
                          {level === "all" ? "All Levels" : level}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                <Separator />

                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => {
                    setSelectedCategory("all");
                    setSelectedLevel("all");
                    setSortBy("relevance");
                  }}
                  data-testid="button-reset-filters"
                >
                  Reset Filters
                </Button>
              </div>
            </Card>
          </aside>

          <div className="flex-1">
            <div className="flex items-center justify-between mb-6 gap-4">
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="lg:hidden"
                  onClick={() => setShowFilters(!showFilters)}
                  data-testid="button-toggle-filters"
                >
                  <Filter className="h-4 w-4 mr-2" />
                  Filters
                </Button>
                <p className="text-muted-foreground">
                  {sortedCourses.length} courses
                </p>
              </div>

              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-48" data-testid="select-sort">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="relevance">Relevance</SelectItem>
                  <SelectItem value="newest">Newest</SelectItem>
                  <SelectItem value="highest-rated">Highest Rated</SelectItem>
                  <SelectItem value="price-low">Price: Low to High</SelectItem>
                  <SelectItem value="price-high">Price: High to Low</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {sortedCourses.map((course) => (
                <CourseCard
                  key={course.id}
                  course={course}
                  instructor={instructorsMap[course.instructorId]}
                />
              ))}
            </div>

            {sortedCourses.length === 0 && (
              <Card className="p-12 text-center">
                <p className="text-muted-foreground">
                  No courses found matching your criteria.
                </p>
                <Button
                  variant="outline"
                  className="mt-4"
                  onClick={() => {
                    setSelectedCategory("all");
                    setSelectedLevel("all");
                  }}
                  data-testid="button-clear-filters"
                >
                  Clear Filters
                </Button>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
