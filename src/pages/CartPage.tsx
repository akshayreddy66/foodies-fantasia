import { Link, useNavigate } from "react-router-dom";
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useCart } from "@/context/CartContext";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { toast } from "sonner";

import { auth, db } from "../firebase";
import { addDoc, collection, doc, getDoc, serverTimestamp } from "firebase/firestore";

export default function CartPage() {
  const navigate = useNavigate();

  const {
    items,
    increment,
    decrement,
    removeFromCart,
    subtotal,
    deliveryFee,
    platformFee,
    total,
    clearCart,
  } = useCart();

  const [promoCode, setPromoCode] = useState("");
  const [loading, setLoading] = useState(false);

  const handleApplyPromo = () => {
    if (promoCode.trim()) {
      toast.info("Promo code applied! demo only");
    }
  };

  const placeOrder = async () => {
  const user = auth.currentUser;

  if (!user) {
    toast.error("Please login first");
    navigate("/login");
    return;
  }

  if (items.length === 0) {
    toast.error("Cart is empty");
    return;
  }

  setLoading(true);

  try {
    const userRef = doc(db, "users", user.uid);
    const userSnap = await getDoc(userRef);

    const userData = userSnap.exists() ? userSnap.data() : {};

    if (!userData.address || !userData.phone) {
      toast.error("Please update phone and address in profile");
      navigate("/profile");
      return;
    }

    const options = {
      key: "rzp_test_SoACE55gLMDOTT",

      amount: total * 100,

      currency: "INR",

      name: "Foodies Fantasia",

      description: "Food Order Payment",

      image:
        "https://cdn-icons-png.flaticon.com/512/5787/5787016.png",

      handler: async function () {

        await addDoc(collection(db, "orders"), {
          userId: user.uid,
          userName:
            userData.name ||
            user.displayName ||
            "Food User",

          email: user.email,

          phone: userData.phone,

          address: userData.address,

          items: items.map((item) => ({
            id: item.id,
            name: item.name,
            price: item.price,
            quantity: item.quantity,
            image: item.image,
            category: item.category,
          })),

          subtotal,
          deliveryFee,
          platformFee,
          total,

          status: "Order Placed",

          paymentMode: "Razorpay",

          createdAt: serverTimestamp(),

          date: new Date().toLocaleString(),
        });

        toast.success("Payment Successful!");

        clearCart();

        navigate("/orders");
      },

      prefill: {
        name:
          userData.name ||
          user.displayName,

        email: user.email,

        contact: userData.phone,
      },

      theme: {
        color: "#f97316",
      },
    };

    const razor = new (window as any).Razorpay(options);

    razor.open();

  } catch (error) {
    console.log(error);
    toast.error("Payment Failed");
  } finally {
    setLoading(false);
  }
};
  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />

        <div className="container mx-auto px-4 py-20 text-center">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
          >
            <ShoppingBag className="w-20 h-20 text-muted-foreground/30 mx-auto mb-4" />

            <h2 className="font-display text-2xl font-bold text-foreground">
              Your cart is empty
            </h2>

            <p className="text-muted-foreground mt-2">
              Looks like you haven't added anything yet.
            </p>

            <Link
              to="/menu"
              className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-hero-gradient text-primary-foreground font-semibold hover:opacity-90 transition-all"
            >
              Browse Menu <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>

        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-display font-bold text-foreground mb-8">
          Your Cart
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            <AnimatePresence>
              {items.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  className="flex gap-4 bg-card rounded-2xl shadow-card p-4"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className="w-24 h-24 rounded-xl object-cover shrink-0"
                  />

                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-card-foreground">
                      {item.name}
                    </h3>

                    <p className="text-sm text-muted-foreground mt-0.5">
                      {item.category}
                    </p>

                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center border border-border rounded-lg overflow-hidden">
                        <button
                          onClick={() => decrement(item.id)}
                          className="p-1.5 hover:bg-secondary transition-colors"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>

                        <span className="px-3 text-sm font-semibold text-foreground">
                          {item.quantity}
                        </span>

                        <button
                          onClick={() => increment(item.id)}
                          className="p-1.5 hover:bg-secondary transition-colors"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <span className="font-bold text-foreground">
                        ₹{item.price * item.quantity}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="self-start p-2 text-muted-foreground hover:text-destructive transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          <div className="bg-card rounded-2xl shadow-card p-6 h-fit sticky top-24">
            <h3 className="font-display text-lg font-bold text-card-foreground mb-4">
              Order Summary
            </h3>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between text-muted-foreground">
                <span>Subtotal</span>
                <span>₹{subtotal}</span>
              </div>

              <div className="flex justify-between text-muted-foreground">
                <span>Delivery Fee</span>
                <span>{deliveryFee === 0 ? "FREE" : `₹${deliveryFee}`}</span>
              </div>

              <div className="flex justify-between text-muted-foreground">
                <span>Platform Fee</span>
                <span>₹{platformFee}</span>
              </div>

              <div className="border-t border-border pt-3 flex justify-between font-bold text-foreground text-base">
                <span>Total</span>
                <span>₹{total}</span>
              </div>
            </div>

            <div className="mt-5 flex gap-2">
              <input
                type="text"
                placeholder="Promo code"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
                className="flex-1 px-3 py-2 rounded-lg bg-background border border-border text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
              />

              <button
                onClick={handleApplyPromo}
                className="px-4 py-2 rounded-lg bg-secondary text-secondary-foreground text-sm font-medium hover:bg-secondary/80 transition-colors"
              >
                Apply
              </button>
            </div>

            <button
              onClick={placeOrder}
              disabled={loading}
              className="w-full mt-5 py-3 rounded-xl bg-hero-gradient text-primary-foreground font-semibold hover:opacity-90 transition-all active:scale-[0.98] disabled:opacity-60"
            >
              {loading ? "Placing Order..." : `Place Order — ₹${total}`}
            </button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}