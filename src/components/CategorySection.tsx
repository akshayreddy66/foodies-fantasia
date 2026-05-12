import { Link } from "react-router-dom";
import { categories } from "@/data/foodData";
import { motion } from "framer-motion";

export default function CategorySection() {
  return (
    <section className="py-10">
      <h2 className="text-2xl font-display font-bold text-foreground mb-6">
        What are you craving?
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {categories.map((cat, i) => (
          <motion.div
            key={cat.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
          >
            <Link
              to={`/menu?category=${cat.name}`}
              className="flex flex-col items-center gap-3 p-6 rounded-2xl bg-card shadow-card hover:shadow-card-hover transition-all duration-300 hover:scale-105 group"
            >
              <span className="text-4xl">{cat.icon}</span>
              <span className="font-semibold text-card-foreground group-hover:text-primary transition-colors">
                {cat.name}
              </span>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
