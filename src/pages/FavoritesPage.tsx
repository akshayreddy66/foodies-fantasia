import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FoodCard from "@/components/FoodCard";
import { useFavorites } from "@/context/FavoritesContext";

export default function FavoritesPage() {
  const { favorites } = useFavorites();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-orange-500 mb-6">
          My Favorites ❤️
        </h1>

        {favorites.length === 0 ? (
          <p className="text-gray-500">No favorite foods added yet.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {favorites.map((item: any, index: number) => (
              <FoodCard key={item.id} item={item} index={index} />
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}