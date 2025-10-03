"use client";

import Navbar from "../../../components/Navbar";
import Image from "next/image";
import { useState, useEffect } from "react";
import Link from "next/link";

export default function ProductsPage() {
  const products = [
    { id: 1, name: "T-Shirt", img: "/images/t-shirt-image.jpg" },
    { id: 2, name: "Jeans", img: "/images/jeans-images.jfif" },
    { id: 3, name: "Sneakers", img: "/images/sneakers-image.jfif" },
    { id: 4, name: "Handbag", img: "/images/handbag-image.jfif" },
    { id: 5, name: "Jacket", img: "/images/Jacket-image.jfif" },
    { id: 6, name: "Boots", img: "/images/boot-image.jfif" },
    { id: 7, name: "Dress", img: "/images/dress-image.jfif" },
    { id: 8, name: "Cap", img: "/images/cap2.avif" },
  ];

  const [wishlist, setWishlist] = useState<number[]>([]);
  const [cart, setCart] = useState<number[]>([]);

  // Load wishlist and cart from LocalStorage
  useEffect(() => {
    const storedWishlist = localStorage.getItem("wishlist");
    if (storedWishlist) setWishlist(JSON.parse(storedWishlist));

    const storedCart = localStorage.getItem("cart");
    if (storedCart) setCart(JSON.parse(storedCart));
  }, []);

  // Save wishlist & cart to LocalStorage whenever they change
  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const toggleWishlist = (productId: number) => {
    if (wishlist.includes(productId)) {
      setWishlist(wishlist.filter(id => id !== productId));
    } else {
      setWishlist([...wishlist, productId]);
    }
  };

  const addToCart = (productId: number) => {
    if (!cart.includes(productId)) {
      setCart([...cart, productId]);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="max-w-6xl mx-auto py-12 px-6">
        <h1 className="text-3xl font-bold mb-8 text-center">Products</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <div key={product.id} className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition relative">
              
              {/* Wishlist Heart */}
              <button
                onClick={() => toggleWishlist(product.id)}
                className="absolute top-2 right-2 text-gray-400 hover:text-red-600"
              >
                {wishlist.includes(product.id) ? (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-red-600" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                  </svg>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 016.364 0L12 7.636l1.318-1.318a4.5 4.5 0 116.364 6.364L12 21.364l-7.682-7.682a4.5 4.5 0 010-6.364z" />
                  </svg>
                )}
              </button>

              <Image
                src={product.img}
                alt={product.name}
                width={250}
                height={250}
                className="rounded mx-auto"
              />
              <h2 className="mt-4 text-lg font-semibold text-center">{product.name}</h2>

              {/* Add to Cart Button */}
              <div className="mt-4 text-center">
                <button
                  onClick={() => addToCart(product.id)}
                  className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Links to Wishlist & Cart */}
        <div className="text-center mt-12 space-x-4">
          <Link href="/wishlist" className="px-6 py-3 bg-green-600 text-white rounded hover:bg-green-700">
            Wishlist ({wishlist.length})
          </Link>
          <Link href="/cart" className="px-6 py-3 bg-green-600 text-white rounded hover:bg-green-700">
            Cart ({cart.length})
          </Link>
        </div>
      </div>
    </div>
  );
}
