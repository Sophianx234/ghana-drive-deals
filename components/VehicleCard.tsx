import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Heart, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

interface VehicleCardProps {
  image: string;
  title: string;
  price: string;
  year: number;
  mileage: string;
  transmission: string;
  location: string;
  featured?: boolean;
  type?: "sale" | "rent";
}

export const VehicleCard = ({
  image,
  title,
  price,
  year,
  mileage,
  transmission,
  location,
  featured = false,
  type = "sale",
}: VehicleCardProps) => {
  return (
    <Card className="group overflow-hidden transition-all duration-300 hover:shadow-[var(--shadow-card-hover)]">
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        <img 
          src={image} 
          alt={title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute left-3 top-3 flex gap-2">
          {featured && (
            <Badge className="bg-accent text-accent-foreground">
              Featured
            </Badge>
          )}
          <Badge variant={type === "rent" ? "default" : "secondary"}>
            {type === "rent" ? "For Rent" : "For Sale"}
          </Badge>
        </div>
        <Button
          size="icon"
          variant="secondary"
          className="absolute right-3 top-3 h-9 w-9 opacity-0 transition-opacity group-hover:opacity-100"
        >
          <Heart className="h-4 w-4" />
        </Button>
      </div>
      
      <div className="p-4">
        <div className="mb-2 flex items-start justify-between gap-2">
          <h3 className="font-semibold leading-tight line-clamp-2">{title}</h3>
          <p className="text-lg font-bold text-primary whitespace-nowrap">{price}</p>
        </div>
        
        <div className="mb-3 flex flex-wrap gap-x-3 gap-y-1 text-sm text-muted-foreground">
          <span>{year}</span>
          <span>•</span>
          <span>{mileage}</span>
          <span>•</span>
          <span>{transmission}</span>
        </div>
        
        <div className="flex items-center gap-1 text-sm text-muted-foreground">
          <MapPin className="h-4 w-4" />
          <span>{location}</span>
        </div>
      </div>
    </Card>
  );
};
