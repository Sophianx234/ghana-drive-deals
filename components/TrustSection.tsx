import { Card } from "@/components/ui/card";
import { Shield, Users, Car, Award } from "lucide-react";

const stats = [
  {
    icon: Car,
    value: "10,000+",
    label: "Active Listings",
  },
  {
    icon: Users,
    value: "50,000+",
    label: "Happy Customers",
  },
  {
    icon: Shield,
    value: "100%",
    label: "Verified Dealers",
  },
  {
    icon: Award,
    value: "4.8/5",
    label: "Average Rating",
  },
];

export const TrustSection = () => {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold">Trusted by Thousands Across Ghana</h2>
          <p className="mt-3 text-lg text-muted-foreground">
            Ghana's most reliable automotive marketplace
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <Card key={stat.label} className="p-6 text-center">
                <div className="mb-4 flex justify-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                    <Icon className="h-7 w-7 text-primary" />
                  </div>
                </div>
                <div className="text-3xl font-bold text-primary">{stat.value}</div>
                <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};
