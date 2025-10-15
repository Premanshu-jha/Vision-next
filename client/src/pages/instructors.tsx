import { InstructorCard } from "@/components/instructor-card";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { useState } from "react";
import { getInstructors } from "@/lib/data";

export default function Instructors() {
  const [searchQuery, setSearchQuery] = useState("");

  // Simple - just get the data
  const instructors = getInstructors();

  const filteredInstructors = instructors.filter((instructor) => {
    const query = searchQuery.toLowerCase();
    return (
      instructor.name.toLowerCase().includes(query) ||
      instructor.bio.toLowerCase().includes(query) ||
      instructor.expertise.some((skill) => skill.toLowerCase().includes(query))
    );
  });

  return (
    <div className="min-h-screen">
      <div className="bg-muted/30 py-12">
        <div className="container mx-auto px-6">
          <h1 className="font-heading font-bold text-4xl lg:text-5xl mb-4">
            Expert Instructors
          </h1>
          <p className="text-lg text-muted-foreground">
            Learn from the best educators around the world
          </p>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        <div className="max-w-xl mb-8">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search instructors by name, expertise..."
              className="pl-9"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              data-testid="input-search-instructors"
            />
          </div>
        </div>

        <p className="text-muted-foreground mb-6">
          {filteredInstructors.length} instructors
        </p>

        {filteredInstructors.length === 0 ? (
          <Card className="p-12 text-center">
            <p className="text-muted-foreground">
              No instructors found matching your search.
            </p>
          </Card>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {filteredInstructors.map((instructor) => (
              <InstructorCard key={instructor.id} instructor={instructor} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
