import { Heart } from "lucide-react";

import { useCart } from "@/context/CartContext";

import {
  useFavorites,
} from "@/context/FavoritesContext";

export default function FoodCard({
  item,
}: any) {

  const { addToCart } = useCart();

  const {
    addFavorite,
    isFavorite,
  } = useFavorites();

  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:scale-105 transition duration-300">

      <div className="relative">

        <img
          src={item.image}
          alt={item.name}
          className="w-full h-56 object-cover"
        />

        <button
          onClick={() =>
            addFavorite(item)
          }
          className="absolute top-3 right-3 bg-white p-2 rounded-full shadow-md"
        >

          <Heart
            className={`w-5 h-5 ${
              isFavorite(item.id)
                ? "fill-red-500 text-red-500"
                : "text-gray-500"
            }`}
          />

        </button>
      </div>

      <div className="p-4">

        <h2 className="text-xl font-bold">
          {item.name}
        </h2>

        <p className="text-gray-500 text-sm mt-1">
          {item.description}
        </p>

        <div className="flex items-center justify-between mt-4">

          <span className="text-2xl font-bold text-orange-500">
            ₹{item.price}
          </span>

          <button
            onClick={() =>
              addToCart(item)
            }
            className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2 rounded-xl font-semibold"
          >
            Add
          </button>

        </div>
      </div>
    </div>
  );
}