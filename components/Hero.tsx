import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import heroImage from "@/assets/hero-cars.jpg";

export const Hero = () => {
  return (
    <section className="relative min-h-[600px] flex items-center">
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `linear-gradient(rgba(21, 50, 91, 0.85), rgba(21, 50, 91, 0.75)), url(${"/assets/hero-cars.jpg"})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      
      <div className="container relative z-10 mx-auto px-4 py-20">
        <div className="max-w-3xl">
          <h1 className="mb-6 text-5xl font-bold leading-tight text-white md:text-6xl">
            Find Your Perfect Ride in Ghana
          </h1>
          <p className="mb-8 text-xl text-white/90">
            Browse thousands of quality vehicles from trusted dealers and private sellers across Ghana
          </p>

          <div className="rounded-xl bg-card p-6 shadow-2xl">
            <Tabs defaultValue="buy" className="w-full">
              <TabsList className="grid w-full grid-cols-3 mb-6">
                <TabsTrigger value="buy">Buy</TabsTrigger>
                <TabsTrigger value="sell">Sell</TabsTrigger>
                <TabsTrigger value="rent">Rent</TabsTrigger>
              </TabsList>

              <TabsContent value="buy">
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  <div className="space-y-2">
                    <Label htmlFor="buy-make">Make</Label>
                    <Select>
                      <SelectTrigger id="buy-make">
                        <SelectValue placeholder="Any make" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="toyota">Toyota</SelectItem>
                        <SelectItem value="honda">Honda</SelectItem>
                        <SelectItem value="mercedes">Mercedes-Benz</SelectItem>
                        <SelectItem value="bmw">BMW</SelectItem>
                        <SelectItem value="ford">Ford</SelectItem>
                        <SelectItem value="nissan">Nissan</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="buy-price">Max Price (GH₵)</Label>
                    <Input id="buy-price" type="number" placeholder="Any" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="buy-region">Region</Label>
                    <Select>
                      <SelectTrigger id="buy-region">
                        <SelectValue placeholder="All Regions" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="greater-accra">Greater Accra</SelectItem>
                        <SelectItem value="ashanti">Ashanti</SelectItem>
                        <SelectItem value="western">Western</SelectItem>
                        <SelectItem value="central">Central</SelectItem>
                        <SelectItem value="eastern">Eastern</SelectItem>
                        <SelectItem value="northern">Northern</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="buy-city">City</Label>
                    <Select>
                      <SelectTrigger id="buy-city">
                        <SelectValue placeholder="All Cities" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="accra">Accra</SelectItem>
                        <SelectItem value="kumasi">Kumasi</SelectItem>
                        <SelectItem value="tema">Tema</SelectItem>
                        <SelectItem value="takoradi">Takoradi</SelectItem>
                        <SelectItem value="cape-coast">Cape Coast</SelectItem>
                        <SelectItem value="tamale">Tamale</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="buy-town">Town</Label>
                    <Select>
                      <SelectTrigger id="buy-town">
                        <SelectValue placeholder="All Towns" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Towns</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="mt-4">
                  <Button size="lg" className="w-full font-semibold">
                    Search Vehicles
                  </Button>
                </div>
              </TabsContent>

              <TabsContent value="sell">
                <div className="text-center py-6">
                  <h3 className="text-xl font-bold mb-3">List Your Vehicle</h3>
                  <p className="text-muted-foreground mb-4">
                    Reach thousands of buyers across Ghana
                  </p>
                  <Button size="lg">Create Listing</Button>
                </div>
              </TabsContent>

              <TabsContent value="rent">
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  <div className="space-y-2">
                    <Label htmlFor="rent-make">Make</Label>
                    <Select>
                      <SelectTrigger id="rent-make">
                        <SelectValue placeholder="Any make" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="toyota">Toyota</SelectItem>
                        <SelectItem value="honda">Honda</SelectItem>
                        <SelectItem value="mercedes">Mercedes-Benz</SelectItem>
                        <SelectItem value="bmw">BMW</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="rent-duration">Rental Duration</Label>
                    <Select>
                      <SelectTrigger id="rent-duration">
                        <SelectValue placeholder="Select duration" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="daily">Daily</SelectItem>
                        <SelectItem value="weekly">Weekly</SelectItem>
                        <SelectItem value="monthly">Monthly</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="rent-rate">Max Daily Rate (GH₵)</Label>
                    <Input id="rent-rate" type="number" placeholder="Any" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="rent-region">Region</Label>
                    <Select>
                      <SelectTrigger id="rent-region">
                        <SelectValue placeholder="All Regions" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="greater-accra">Greater Accra</SelectItem>
                        <SelectItem value="ashanti">Ashanti</SelectItem>
                        <SelectItem value="western">Western</SelectItem>
                        <SelectItem value="central">Central</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="rent-city">City</Label>
                    <Select>
                      <SelectTrigger id="rent-city">
                        <SelectValue placeholder="All Cities" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="accra">Accra</SelectItem>
                        <SelectItem value="kumasi">Kumasi</SelectItem>
                        <SelectItem value="tema">Tema</SelectItem>
                        <SelectItem value="takoradi">Takoradi</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="rent-town">Town</Label>
                    <Select>
                      <SelectTrigger id="rent-town">
                        <SelectValue placeholder="All Towns" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Towns</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="mt-4">
                  <Button size="lg" className="w-full font-semibold">
                    Search Rentals
                  </Button>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </section>
  );
};
