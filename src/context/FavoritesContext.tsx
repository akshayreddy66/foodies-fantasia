import React, { createContext, useContext, useEffect, useState } from "react";

const FavoritesContext = createContext<any>(null);

export function FavoritesProvider({ children }: any) {
  const [favorites, setFavorites] = useState<any[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("favorites");
    if (saved) setFavorites(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  const addFavorite = (food: any) => {
    const exists = favorites.find((item) => item.id === food.id);

    if (exists) {
      setFavorites(favorites.filter((item) => item.id !== food.id));
    } else {
      setFavorites([...favorites, food]);
    }
  };

  const isFavorite = (id: string) => {
    return favorites.some((item) => item.id === id);
  };

  return (
    <FavoritesContext.Provider value={{ favorites, addFavorite, isFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  return useContext(FavoritesContext);
}