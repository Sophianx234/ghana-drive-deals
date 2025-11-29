import { Card } from "@/components/ui/card";

const popularMakes = [
  { name: "Toyota", count: "1,234 vehicles", logo: "🚗" },
  { name: "Honda", count: "892 vehicles", logo: "🚙" },
  { name: "Mercedes-Benz", count: "567 vehicles", logo: "🚘" },
  { name: "BMW", count: "432 vehicles", logo: "🚕" },
  { name: "Ford", count: "398 vehicles", logo: "🚗" },
  { name: "Nissan", count: "365 vehicles", logo: "🚙" },
  { name: "Hyundai", count: "289 vehicles", logo: "🚘" },
  { name: "Kia", count: "234 vehicles", logo: "🚕" },
];

export const PopularMakes = () => {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h2 className="text-3xl font-bold">Popular Makes</h2>
          <p className="mt-2 text-muted-foreground">
            Browse vehicles by the most popular manufacturers
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-4">
          {popularMakes.map((make) => (
            <Card
              key={make.name}
              className="group cursor-pointer p-6 text-center transition-all duration-300 hover:shadow-[var(--shadow-card-hover)] hover:border-primary"
            >
              <div className="mb-3 text-4xl">{make.logo}</div>
              <h3 className="font-semibold">{make.name}</h3>
              <p className="text-sm text-muted-foreground">{make.count}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
