import { Button } from "@/components/ui/button";
import { Search, Heart, User } from "lucide-react";

export const Header = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-8">
          <a href="/" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-primary/80">
              <span className="text-xl font-bold text-primary-foreground">GR</span>
            </div>
            <span className="text-xl font-bold">GhanaRides</span>
          </a>
          
          <nav className="hidden md:flex items-center gap-6">
            <a href="#" className="text-sm font-medium transition-colors hover:text-primary">
              Buy
            </a>
            <a href="#" className="text-sm font-medium transition-colors hover:text-primary">
              Sell
            </a>
            <a href="#" className="text-sm font-medium transition-colors hover:text-primary">
              Rent
            </a>
            <a href="#" className="text-sm font-medium transition-colors hover:text-primary">
              Finance
            </a>
            <a href="#" className="text-sm font-medium transition-colors hover:text-primary">
              Research
            </a>
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="hidden md:flex">
            <Heart className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon">
            <User className="h-5 w-5" />
          </Button>
          <Button className="hidden md:flex">Sell or Rent Your Car</Button>
        </div>
      </div>
    </header>
  );
};
