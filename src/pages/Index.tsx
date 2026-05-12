import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import CategorySection from "@/components/CategorySection";
import FoodCard from "@/components/FoodCard";
import Footer from "@/components/Footer";
import { foodItems } from "@/data/foodData";
import { Link } from "react-router-dom";

export default function Index() {
  const popular = foodItems.filter((f) => f.isPopular);
  const specialOffers = foodItems.filter((f) => f.isSpecialOffer);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="container mx-auto px-4">
        <HeroSection />
        <CategorySection />

        {/* Popular Dishes */}
        <section className="py-10">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-display font-bold text-foreground">
              Popular Dishes
            </h2>
            <Link
              to="/menu"
              className="text-sm font-medium text-primary hover:underline"
            >
              View All →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {popular.map((item, i) => (
              <FoodCard key={item.id} item={item} index={i} />
            ))}
          </div>
        </section>

        {/* Special Offers */}
        <section className="py-10">
          <h2 className="text-2xl font-display font-bold text-foreground mb-6">
            🔥 Special Offers
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {specialOffers.map((item, i) => (
              <FoodCard key={item.id} item={item} index={i} />
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
