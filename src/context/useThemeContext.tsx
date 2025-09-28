"use client";

import { createContext, useContext, useState } from "react";

const ThemeContext = createContext<any>(null);

export function ThemeProvider({ children }: any) {
  const [favorite, setFavorite] = useState([]);

  const toggleProduct = () => {
    const fav = localStorage.setItem("favorite", JSON.stringify(Array));
  };

  return (
    <ThemeContext.Provider value={{ favorite, setFavorite, toggleProduct }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useThemeContext() {
  return useContext(ThemeContext);
}
