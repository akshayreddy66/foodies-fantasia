import { useState, useMemo, useEffect } from "react";
import { Search } from "lucide-react";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FoodCard from "@/components/FoodCard";

import { db } from "../firebase";

import {
  collection,
  getDocs,
} from "firebase/firestore";

import {
  foodItems,
} from "@/data/foodData";

type SortOption =
  | "default"
  | "price-low"
  | "price-high";

export default function MenuPage() {

  const [firebaseFoods, setFirebaseFoods] =
    useState<any[]>([]);

  const [search, setSearch] =
    useState("");

  const [activeCategory, setActiveCategory] =
    useState<string>("All");

  const [sort, setSort] =
    useState<SortOption>("default");

  useEffect(() => {
    fetchFoods();
  }, []);

  const fetchFoods = async () => {
    try {

      const snapshot = await getDocs(
        collection(db, "foods")
      );

      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setFirebaseFoods(data);

    } catch (error) {
      console.log(error);
    }
  };

  // combine static + firebase foods
  const allFoods = [
    ...foodItems,
    ...firebaseFoods,
  ];

 const categories = useMemo(() => {
  const unique = [
    ...new Set(
      allFoods
        .map((item) => item.category?.trim())
        .filter(Boolean)
    ),
  ];

  return unique;
}, [allFoods]);

  const filtered = useMemo(() => {

    let items = [...allFoods];

    if (activeCategory !== "All") {
   items = items.filter(
  (i) => i.category?.trim() === activeCategory
);
    }

    if (search.trim()) {

      const q = search.toLowerCase();

      items = items.filter(
        (i) =>
          i.name.toLowerCase().includes(q)
      );
    }

    if (sort === "price-low") {
      items.sort((a, b) => a.price - b.price);
    }

    if (sort === "price-high") {
      items.sort((a, b) => b.price - a.price);
    }

    return items;

  }, [allFoods, activeCategory, search, sort]);

  return (
    <div className="min-h-screen bg-background">

      <Navbar />

      <main className="container mx-auto px-4 py-8">

        <h1 className="text-3xl font-bold mb-6">
          Our Menu
        </h1>

        {/* Search */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">

          <div className="relative flex-1">

            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />

            <input
              type="text"
              placeholder="Search dishes..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              className="w-full pl-10 pr-4 py-3 rounded-xl border"
            />

          </div>

          <select
            value={sort}
            onChange={(e) =>
              setSort(e.target.value as SortOption)
            }
            className="px-4 py-3 rounded-xl border"
          >

            <option value="default">
              Sort By
            </option>

            <option value="price-low">
              Price Low to High
            </option>

            <option value="price-high">
              Price High to Low
            </option>

          </select>

        </div>

        {/* Categories */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2">

          <button
            onClick={() =>
              setActiveCategory("All")
            }
            className={`px-4 py-2 rounded-xl ${
              activeCategory === "All"
                ? "bg-orange-500 text-white"
                : "bg-white border"
            }`}
          >
            All
          </button>

          {categories.map((cat, index) => (
            <button
              key={index}
              onClick={() =>
                setActiveCategory(cat)
              }
              className={`px-4 py-2 rounded-xl ${
                activeCategory === cat
                  ? "bg-orange-500 text-white"
                  : "bg-white border"
              }`}
            >
              {cat}
            </button>
          ))}

        </div>

        {/* Foods */}
        {filtered.length === 0 ? (

          <div className="text-center py-20">

            <h2 className="text-2xl font-bold">
              No Foods Found
            </h2>

          </div>

        ) : (

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">

            {filtered.map((item, i) => (
              <FoodCard
                key={item.id}
                item={item}
                index={i}
              />
            ))}

          </div>

        )}

      </main>

      <Footer />

    </div>
  );
}