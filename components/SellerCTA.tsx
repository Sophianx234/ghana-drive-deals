import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CheckCircle2 } from "lucide-react";

const benefits = [
  "Reach thousands of verified buyers",
  "Free vehicle listing",
  "Secure payment processing",
  "Professional seller support",
];

export const SellerCTA = () => {
  return (
    <section className="bg-gradient-to-br from-primary to-primary/80 py-16">
      <div className="container mx-auto px-4">
        <Card className="overflow-hidden border-0">
          <div className="grid gap-8 p-8 md:grid-cols-2 md:items-center md:p-12">
            <div>
              <h2 className="text-3xl font-bold md:text-4xl">
                Ready to Sell Your Vehicle?
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                List your vehicle on GhanaRides and connect with thousands of potential buyers across Ghana.
              </p>

              <ul className="mt-6 space-y-3">
                {benefits.map((benefit) => (
                  <li key={benefit} className="flex items-center gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-3">
                <Button size="lg" className="font-semibold">
                  List Your Vehicle
                </Button>
                <Button variant="outline" size="lg">
                  Learn More
                </Button>
              </div>
            </div>

            <div className="hidden md:block">
              <div className="rounded-lg bg-muted/50 p-8">
                <div className="space-y-4">
                  <div className="text-center">
                    <div className="text-5xl font-bold text-primary">FREE</div>
                    <p className="mt-2 text-sm text-muted-foreground">Basic Listing</p>
                  </div>
                  <div className="border-t pt-4 text-center">
                    <div className="text-3xl font-bold">48 Hours</div>
                    <p className="mt-1 text-sm text-muted-foreground">Average Time to Sell</p>
                  </div>
                  <div className="border-t pt-4 text-center">
                    <div className="text-3xl font-bold">1000+</div>
                    <p className="mt-1 text-sm text-muted-foreground">Vehicles Sold Monthly</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
};
