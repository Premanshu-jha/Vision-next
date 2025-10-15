import { Link } from "wouter";
import { Card } from "@/components/ui/card";
import {
  Code,
  Palette,
  Briefcase,
  LineChart,
  Camera,
  Music,
  Heart,
  Cpu,
  type LucideIcon,
} from "lucide-react";
import type { Category } from "@shared/schema";

const iconMap: Record<string, LucideIcon> = {
  Code,
  Palette,
  Briefcase,
  LineChart,
  Camera,
  Music,
  Heart,
  Cpu,
};

interface CategoryCardProps {
  category: Category;
}

export function CategoryCard({ category }: CategoryCardProps) {
  const IconComponent = iconMap[category.icon] || Code;

  return (
    <Link href={`/courses?category=${category.id}`}>
      <Card
        className="group p-6 hover-elevate active-elevate-2 transition-all duration-200 hover:shadow-lg"
        data-testid={`card-category-${category.id}`}
      >
        <div className="flex flex-col items-center text-center space-y-4">
          <div className="p-4 rounded-full bg-primary/10">
            <IconComponent className="h-10 w-10 text-primary" />
          </div>
          <div className="space-y-1">
            <h3 className="font-heading font-semibold text-lg">{category.name}</h3>
            <p className="text-sm text-muted-foreground">
              {category.courseCount} courses
            </p>
          </div>
        </div>
      </Card>
    </Link>
  );
}
