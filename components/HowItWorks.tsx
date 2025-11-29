import { Card } from "@/components/ui/card";
import { Search, FileCheck, Car, ShieldCheck } from "lucide-react";

const steps = [
  {
    icon: Search,
    title: "Search & Browse",
    description: "Browse thousands of vehicles using our advanced filters to find exactly what you need.",
  },
  {
    icon: FileCheck,
    title: "Compare & Review",
    description: "Compare multiple vehicles, check detailed specs, and read verified reviews from other buyers.",
  },
  {
    icon: Car,
    title: "Inspect & Test Drive",
    description: "Schedule inspections and test drives with sellers at your convenience.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Purchase",
    description: "Complete your purchase securely with our trusted payment and documentation process.",
  },
];

export const HowItWorks = () => {
  return (
    <section className="bg-muted/30 py-16">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold">How GhanaRides Works</h2>
          <p className="mt-3 text-lg text-muted-foreground">
            Your journey to finding the perfect vehicle in 4 simple steps
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <Card key={step.title} className="relative p-6 text-center">
                <div className="absolute -top-4 left-1/2 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                  {index + 1}
                </div>
                <div className="mb-4 mt-2 flex justify-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                    <Icon className="h-8 w-8 text-primary" />
                  </div>
                </div>
                <h3 className="mb-2 font-semibold">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.description}</p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};
