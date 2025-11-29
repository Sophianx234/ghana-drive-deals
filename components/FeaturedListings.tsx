import carSedan from "/assets/car-sedan.jpg";
import carSuv from "/assets/car-suv.jpg";
import carTruck from "/assets/car-truck.jpg";
import carLuxury from "/assets/car-luxury.jpg";
import { VehicleCard } from "./VehicleCard";

const featuredVehicles = [
  {
    id: 1,
    image: "/assets/car-sedan.jpg",
    title: "2021 Toyota Camry XLE",
    price: "GH₵ 185,000",
    year: 2021,
    mileage: "32,000 km",
    transmission: "Automatic",
    location: "Accra",
    featured: true,
    type: "sale" as const,
  },
  {
    id: 2,
    image: "/assets/car-suv.jpg",
    title: "2022 Mercedes G-Class AMG",
    price: "GH₵ 450/day",
    year: 2022,
    mileage: "15,000 km",
    transmission: "Automatic",
    location: "Kumasi",
    featured: true,
    type: "rent" as const,
  },
  {
    id: 3,
    image: "/assets/car-truck.jpg",
    title: "2020 Ford F-150 XLT",
    price: "GH₵ 225,000",
    year: 2020,
    mileage: "48,000 km",
    transmission: "Automatic",
    location: "Tema",
    featured: true,
    type: "sale" as const,
  },
  {
    id: 4,
    image: "/assets/car-luxury.jpg",
    title: "2023 BMW 5 Series",
    price: "GH₵ 350/day",
    year: 2023,
    mileage: "8,000 km",
    transmission: "Automatic",
    location: "Accra",
    featured: true,
    type: "rent" as const,
  },
];

export const FeaturedListings = () => {
  return (
    <section className="bg-muted/30 py-16">
      <div className="container mx-auto px-4">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold">Featured Vehicles</h2>
            <p className="mt-2 text-muted-foreground">
              Premium vehicles for sale and rent from verified dealers
            </p>
          </div>
          <a href="#" className="hidden text-primary hover:underline md:block">
            View all →
          </a>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredVehicles.map((vehicle) => (
            <VehicleCard key={vehicle.id} {...vehicle} />
          ))}
        </div>
      </div>
    </section>
  );
};
