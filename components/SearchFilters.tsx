import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

export const SearchFilters = () => {
  return (
    <section className="border-b bg-muted/30 py-8">
      <div className="container mx-auto px-4">
        <Tabs defaultValue="buy" className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-3 mb-6">
            <TabsTrigger value="buy">Buy</TabsTrigger>
            <TabsTrigger value="sell">Sell</TabsTrigger>
            <TabsTrigger value="rent">Rent</TabsTrigger>
          </TabsList>

          <TabsContent value="buy">
            <Card className="p-6">
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">

            <div className="space-y-2">
              <Label htmlFor="make">Make</Label>
              <Select>
                <SelectTrigger id="make">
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
              <Label htmlFor="model">Model</Label>
              <Select>
                <SelectTrigger id="model">
                  <SelectValue placeholder="Any model" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Models</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="price-min">Min Price (GH₵)</Label>
              <Input id="price-min" type="number" placeholder="0" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="price-max">Max Price (GH₵)</Label>
              <Input id="price-max" type="number" placeholder="Any" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="year-min">Min Year</Label>
              <Select>
                <SelectTrigger id="year-min">
                  <SelectValue placeholder="Any year" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="2024">2024</SelectItem>
                  <SelectItem value="2023">2023</SelectItem>
                  <SelectItem value="2022">2022</SelectItem>
                  <SelectItem value="2021">2021</SelectItem>
                  <SelectItem value="2020">2020</SelectItem>
                  <SelectItem value="2019">2019</SelectItem>
                  <SelectItem value="2018">2018</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="year-max">Max Year</Label>
              <Select>
                <SelectTrigger id="year-max">
                  <SelectValue placeholder="Any year" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="2024">2024</SelectItem>
                  <SelectItem value="2023">2023</SelectItem>
                  <SelectItem value="2022">2022</SelectItem>
                  <SelectItem value="2021">2021</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="region">Region</Label>
              <Select>
                <SelectTrigger id="region">
                  <SelectValue placeholder="All Regions" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="greater-accra">Greater Accra</SelectItem>
                  <SelectItem value="ashanti">Ashanti</SelectItem>
                  <SelectItem value="western">Western</SelectItem>
                  <SelectItem value="central">Central</SelectItem>
                  <SelectItem value="eastern">Eastern</SelectItem>
                  <SelectItem value="northern">Northern</SelectItem>
                  <SelectItem value="volta">Volta</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="city">City</Label>
              <Select>
                <SelectTrigger id="city">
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
              <Label htmlFor="town">Town</Label>
              <Select>
                <SelectTrigger id="town">
                  <SelectValue placeholder="All Towns" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Towns</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="body-type">Body Type</Label>
              <Select>
                <SelectTrigger id="body-type">
                  <SelectValue placeholder="Any type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="sedan">Sedan</SelectItem>
                  <SelectItem value="suv">SUV</SelectItem>
                  <SelectItem value="truck">Truck</SelectItem>
                  <SelectItem value="coupe">Coupe</SelectItem>
                  <SelectItem value="van">Van</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <Button size="lg" className="flex-1 md:flex-initial">
                  Search Vehicles
                </Button>
                <Button variant="outline" size="lg">
                  Reset
                </Button>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="sell">
            <Card className="p-6">
              <div className="text-center py-8">
                <h3 className="text-2xl font-bold mb-4">List Your Vehicle</h3>
                <p className="text-muted-foreground mb-6">
                  Reach thousands of buyers across Ghana
                </p>
                <Button size="lg">Create Listing</Button>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="rent">
            <Card className="p-6">
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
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
                  <Label htmlFor="rent-region">Region</Label>
                  <Select>
                    <SelectTrigger id="rent-region">
                      <SelectValue placeholder="All Regions" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="greater-accra">Greater Accra</SelectItem>
                      <SelectItem value="ashanti">Ashanti</SelectItem>
                      <SelectItem value="western">Western</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="rental-duration">Rental Duration</Label>
                  <Select>
                    <SelectTrigger id="rental-duration">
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
                  <Label htmlFor="rent-price">Max Daily Rate (GH₵)</Label>
                  <Input id="rent-price" type="number" placeholder="Any" />
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <Button size="lg" className="flex-1 md:flex-initial">
                  Search Rentals
                </Button>
                <Button variant="outline" size="lg">
                  Reset
                </Button>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
};
