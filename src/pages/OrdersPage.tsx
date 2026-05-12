import { useEffect, useState } from "react";
import { auth, db } from "../firebase";
import { onAuthStateChanged } from "firebase/auth";
import { collection, getDocs, query, where } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const steps = ["Order Placed", "Preparing", "Out for Delivery", "Delivered"];

export default function OrdersPage() {
  const navigate = useNavigate();
  const [orders, setOrders] = useState<any[]>([]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        navigate("/login");
        return;
      }

      const q = query(collection(db, "orders"), where("userId", "==", user.uid));
      const snapshot = await getDocs(q);

      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setOrders(data);
    });

    return () => unsubscribe();
  }, [navigate]);

  return (
    <div className="min-h-screen bg-orange-50">
      <Navbar />

      <main className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-orange-500 mb-6">
  <div className="relative w-full overflow-hidden h-24 mb-10 bg-orange-100 rounded-2xl">

  <div className="absolute top-1/2 -translate-y-1/2 animate-[moveBike_6s_linear_infinite]">
    <img
      src="https://cdn-icons-png.flaticon.com/512/2972/2972185.png"
      alt="bike"
      className="w-20 h-20"
    />
  </div>

  <p className="absolute right-6 top-1/2 -translate-y-1/2 text-orange-600 font-bold text-lg">
    Your food is on the way 🚚
  </p>

</div>
          My Orders 🚚
        </h1>

        {orders.length === 0 ? (
          <div className="bg-white p-8 rounded-2xl shadow text-center">
            <p className="text-gray-500">No orders found.</p>
          </div>
        ) : (
          <div className="grid gap-6">
            {orders.map((order) => {
              const currentStep = steps.indexOf(order.status);

              return (
                <div key={order.id} className="bg-white p-6 rounded-2xl shadow">
                  <div className="flex justify-between gap-3 flex-wrap">
                    <h2 className="font-bold text-lg">
                      Order ID: {order.id}
                    </h2>

                    <span className="px-4 py-1 rounded-full bg-orange-100 text-orange-600 text-sm font-bold">
                      {order.status}
                    </span>
                  </div>

                  <div className="mt-5 grid grid-cols-4 gap-2">
                    {steps.map((step, index) => (
                      <div key={step} className="text-center">
                        <div
                          className={`w-9 h-9 rounded-full mx-auto flex items-center justify-center text-white font-bold ${
                            index <= currentStep
                              ? "bg-orange-500"
                              : "bg-gray-300"
                          }`}
                        >
                          {index + 1}
                        </div>

                        <p
                          className={`text-xs mt-2 ${
                            index <= currentStep
                              ? "text-orange-600 font-semibold"
                              : "text-gray-400"
                          }`}
                        >
                          {step}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 space-y-2 text-gray-700">
                    <p>
                      <b>Total:</b> ₹{order.total}
                    </p>
                    <p>
                      <b>Payment:</b> {order.paymentMode || "Cash on Delivery"}
                    </p>
                    <p>
                      <b>Address:</b> {order.address}
                    </p>
                    <p>
                      <b>Date:</b> {order.date}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}