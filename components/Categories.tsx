import { Card } from "@/components/ui/card";
import { Car, Truck, Bus, Bike } from "lucide-react";

const categories = [
  { name: "Sedans", icon: Car, count: "2,345 listings" },
  { name: "SUVs", icon: Truck, count: "1,892 listings" },
  { name: "Trucks", icon: Truck, count: "987 listings" },
  { name: "Motorcycles", icon: Bike, count: "543 listings" },
];

export const Categories = () => {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <h2 className="mb-8 text-3xl font-bold">Browse by Category</h2>
        
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <Card 
                key={category.name}
                className="group cursor-pointer p-6 transition-all duration-300 hover:shadow-[var(--shadow-card-hover)] hover:border-primary"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold">{category.name}</h3>
                    <p className="text-sm text-muted-foreground">{category.count}</p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};
