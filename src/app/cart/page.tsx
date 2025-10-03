"use client";

import Navbar from "../../../components/Navbar";
import Image from "next/image";
import { useState, useEffect } from "react";
import Link from "next/link";

interface Product {
  id: number;
  name: string;
  img: string;
}

export default function CartPage() {
  const products: Product[] = [
    { id: 1, name: "T-Shirt", img: "https://via.placeholder.com/250x250?text=T-Shirt" },
    { id: 2, name: "Jeans", img: "https://via.placeholder.com/250x250?text=Jeans" },
    { id: 3, name: "Sneakers", img: "https://via.placeholder.com/250x250?text=Sneakers" },
    { id: 4, name: "Handbag", img: "https://via.placeholder.com/250x250?text=Handbag" },
    { id: 5, name: "Jacket", img: "https://via.placeholder.com/250x250?text=Jacket" },
    { id: 6, name: "Boots", img: "https://via.placeholder.com/250x250?text=Boots" },
    { id: 7, name: "Dress", img: "https://via.placeholder.com/250x250?text=Dress" },
    { id: 8, name: "Cap", img: "https://via.placeholder.com/250x250?text=Cap" },
  ];

  const [cart, setCart] = useState<number[]>([]);

  useEffect(() => {
    const storedCart = localStorage.getItem("cart");
    if (storedCart) setCart(JSON.parse(storedCart));
  }, []);

  const cartProducts = products.filter(product => cart.includes(product.id));

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="max-w-6xl mx-auto py-12 px-6">
        <h2 className="text-3xl font-bold mb-8 text-center">Your Cart</h2>

        {cartProducts.length === 0 ? (
          <p className="text-center text-gray-500">Your cart is empty.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {cartProducts.map(product => (
              <div key={product.id} className="bg-white p-4 rounded-lg shadow">
                <Image
                  src={product.img}
                  alt={product.name}
                  width={250}
                  height={250}
                  className="rounded mx-auto"
                />
                <h3 className="mt-4 text-lg font-semibold text-center">{product.name}</h3>
              </div>
            ))}
          </div>
        )}

        <div className="text-center mt-12">
          <Link href="/" className="px-6 py-3 bg-green-600 text-white rounded hover:bg-green-700">
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
