import { Link } from "react-router-dom";
import heroBanner from "@/assets/hero-banner.jpg";
import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden rounded-2xl mx-4 mt-4 md:mx-0 md:mt-6">
      <div className="relative h-[400px] md:h-[480px]">
        <img
          src={heroBanner}
          alt="Delicious Indian food spread"
          className="absolute inset-0 w-full h-full object-cover"
          width={1280}
          height={640}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/50 to-transparent" />
        <div className="relative z-10 flex flex-col justify-center h-full px-8 md:px-16 max-w-2xl">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-5xl font-display font-extrabold text-primary-foreground leading-tight"
          >
            Delicious Food,
            <br />
            <span className="text-warm">Delivered Fast</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-4 text-primary-foreground/80 text-base md:text-lg max-w-md"
          >
            From crispy dosas to aromatic biryanis — explore our curated menu of
            authentic Indian flavors.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Link
              to="/menu"
              className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-hero-gradient text-primary-foreground font-semibold text-sm shadow-lg hover:shadow-xl transition-all hover:scale-105"
            >
              Explore Menu →
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
