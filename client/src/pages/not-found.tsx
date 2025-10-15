import { Link } from "wouter";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AlertCircle } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <Card className="p-12 text-center max-w-md mx-4">
        <AlertCircle className="h-16 w-16 mx-auto mb-4 text-destructive" />
        <h1 className="font-heading font-bold text-3xl mb-2">404 - Page Not Found</h1>
        <p className="text-muted-foreground mb-6">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Link href="/">
          <Button data-testid="button-home">Go to Homepage</Button>
        </Link>
      </Card>
    </div>
  );
}
