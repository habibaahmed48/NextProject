"use client";
import Navbar from "../../../components/Navbar";
import Image from "next/image";
import { useState, useEffect } from "react";

type ProductType = { id: number; name: string; img: string; };

export default function WishlistPage() {
  const [wishlist, setWishlist] = useState<ProductType[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem("wishlist");
    if (stored) setWishlist(JSON.parse(stored));
  }, []);

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <div className="max-w-6xl mx-auto py-12 px-6">
        <h2 className="text-3xl font-bold mb-8 text-center">Wishlist</h2>
        {wishlist.length === 0 ? (
          <p className="text-center text-gray-500">Your wishlist is empty.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {wishlist.map(product => (
              <div key={product.id} className="bg-white p-4 rounded-lg shadow">
                <Image
                  src={product.img}
                  alt={product.name}
                  width={250}
                  height={250}
                  className="rounded mx-auto object-cover"
                />
                <h3 className="mt-4 text-lg font-semibold text-center">{product.name}</h3>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
