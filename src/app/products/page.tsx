"use client";
import { useEffect, useState } from "react";
import { useThemeContext } from "@/context/useThemeContext";
import Image from "next/image";

export default function Products() {
  const { favorite, setFavorite, toggleProduct } = useThemeContext();
  const [products, setProducts] = useState<any[]>([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  });

  const addFav = (product: any) => {
    if (favorite.find((f: any) => f.id === product.id)) {
      setFavorite(favorite.filter((f: any) => f.id !== product.id));
    } else {
      setFavorite([...favorite, product]);
    }
    if (toggleProduct) toggleProduct(product.id);
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6">Products</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((product) => {
          const isFav = favorite.some((f: any) => f.id === product.id);

          return (
            <div
              key={product.id}
              className="bg-white rounded-2xl shadow-md p-4 flex flex-col hover:shadow-xl transition"
            >
              <h3 className="font-bold text-lg truncate">{product.title}</h3>
              <p className="text-gray-600 text-sm line-clamp-3">
                {product.description}
              </p>
              <p className="mt-2 font-bold text-blue-600">${product.price}</p>
              <span className="text-xs text-gray-500">{product.category}</span>

              <button
                onClick={() => addFav(product)}
                className={`mt-4 px-4 py-2 rounded-lg font-medium transition ${
                  isFav
                    ? "bg-blue-300  hover:bg-blue-100 text-black"
                    : "bg-gray-200 text-gray-800 hover:bg-gray-300"
                }`}
              >
                {isFav ? "Remove Favorite" : "Add Favorite"}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
