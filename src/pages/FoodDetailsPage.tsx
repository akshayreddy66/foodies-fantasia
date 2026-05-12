import { useParams, Link } from "react-router-dom";
import { Star, Minus, Plus, ArrowLeft } from "lucide-react";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FoodCard from "@/components/FoodCard";
import { foodItems } from "@/data/foodData";
import { useCart } from "@/context/CartContext";
import { motion } from "framer-motion";

export default function FoodDetailsPage() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  const item = foodItems.find((f) => f.id === id);
  if (!item) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-20 text-center">
          <span className="text-6xl mb-4 block">😕</span>
          <h2 className="font-display text-2xl font-bold text-foreground">
            Dish not found
          </h2>
          <Link to="/menu" className="text-primary mt-4 inline-block hover:underline">
            ← Back to Menu
          </Link>
        </div>
      </div>
    );
  }

  const related = foodItems
    .filter((f) => f.category === item.category && f.id !== item.id)
    .slice(0, 4);

  const handleAdd = () => {
    for (let i = 0; i < quantity; i++) addToCart(item);
    setQuantity(1);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <Link
          to="/menu"
          className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Menu
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="rounded-2xl overflow-hidden shadow-card"
          >
            <img
              src={item.image}
              alt={item.name}
              width={640}
              height={512}
              className="w-full h-full object-cover aspect-[4/3]"
            />
          </motion.div>

          {/* Details */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col justify-center"
          >
            <span className="text-xs text-muted-foreground bg-secondary px-3 py-1 rounded-lg w-fit mb-3">
              {item.category}
            </span>
            <h1 className="font-display text-3xl font-bold text-foreground">
              {item.name}
            </h1>
            <div className="flex items-center gap-2 mt-2">
              <div className="flex items-center gap-1 text-accent">
                <Star className="w-4 h-4 fill-current" />
                <span className="text-sm font-semibold">{item.rating}</span>
              </div>
              {item.isSpecialOffer && item.discount && (
                <span className="text-xs bg-accent text-accent-foreground px-2 py-0.5 rounded-md font-bold">
                  {item.discount}% OFF
                </span>
              )}
            </div>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              {item.description}
            </p>
            <div className="mt-6">
              <span className="text-3xl font-bold text-foreground">
                ₹{item.price}
              </span>
            </div>

            {/* Quantity selector */}
            <div className="flex items-center gap-4 mt-6">
              <div className="flex items-center border border-border rounded-xl overflow-hidden">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-2.5 hover:bg-secondary transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-5 py-2 font-semibold text-foreground">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-2.5 hover:bg-secondary transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              <button
                onClick={handleAdd}
                className="flex-1 py-3 rounded-xl bg-hero-gradient text-primary-foreground font-semibold hover:opacity-90 transition-all active:scale-[0.98]"
              >
                Add to Cart — ₹{item.price * quantity}
              </button>
            </div>
          </motion.div>
        </div>

        {/* Related items */}
        {related.length > 0 && (
          <section className="mt-16">
            <h2 className="text-2xl font-display font-bold text-foreground mb-6">
              You might also like
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {related.map((r, i) => (
                <FoodCard key={r.id} item={r} index={i} />
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer />
    </div>
  );
}
