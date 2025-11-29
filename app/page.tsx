import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Categories } from "@/components/Categories";
import { FeaturedListings } from "@/components/FeaturedListings";
import { PopularMakes } from "@/components/PopularMakes";
import { HowItWorks } from "@/components/HowItWorks";
import { TrustSection } from "@/components/TrustSection";
import { SellerCTA } from "@/components/SellerCTA";
import { Footer } from "@/components/Footer";

const Homepage = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <Categories />
        <FeaturedListings />
        <PopularMakes />
        <HowItWorks />
        <TrustSection />
        <SellerCTA />
      </main>
      <Footer />
    </div>
  );
};

export default Homepage;
