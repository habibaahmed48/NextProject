  "use client";
import Navbar from "../../../components/Navbar";
import Image from "next/image";
import { useState, useEffect } from "react";
import Link from "next/link";

type ProductType = { id: number; name: string; img: string; };

export default function HomePage() {
  const products: ProductType[] = [
     { id: 1, name: "T-Shirt", img: "/images/t-shirt-image.jpg" },
    { id: 2, name: "Jeans", img: "/images/jeans-images.jfif" },
     { id: 3, name: "Sneakers", img: "/images/sneakers-image.jfif" },
     { id: 4, name: "Handbag", img: "/images/handbag-image.jfif" },
     { id: 5, name: "Jacket", img: "/images/Jacket-image.jfif" },
     { id: 6, name: "Boots", img: "/images/boot-image.jfif" },
     { id: 7, name: "Dress", img: "/images/dress-image.jfif" },
     { id: 8, name: "Cap", img: "/images/cap2.avif" },
  ];

  const [wishlist, setWishlist] = useState<ProductType[]>([]);
  const [cart, setCart] = useState<ProductType[]>([]);

  useEffect(() => {
    const storedWishlist = localStorage.getItem("wishlist");
    if (storedWishlist) setWishlist(JSON.parse(storedWishlist));
    const storedCart = localStorage.getItem("cart");
    if (storedCart) setCart(JSON.parse(storedCart));
  }, []);

  const toggleWishlist = (product: ProductType) => {
    const storedWishlist = localStorage.getItem("wishlist");
    const list = storedWishlist ? JSON.parse(storedWishlist) : [];
    let newList;
    if (list.find((p: ProductType) => p.id === product.id)) {
      newList = list.filter((p: ProductType) => p.id !== product.id);
    } else {
      newList = [...list, product];
    }
    localStorage.setItem("wishlist", JSON.stringify(newList));
    setWishlist(newList);
  };

  const addToCart = (product: ProductType) => {
    const storedCart = localStorage.getItem("cart");
    const list = storedCart ? JSON.parse(storedCart) : [];
    if (!list.find((p: ProductType) => p.id === product.id)) {
      const newList = [...list, product];
      localStorage.setItem("cart", JSON.stringify(newList));
      setCart(newList);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="h-[70vh] flex flex-col justify-center items-center bg-green-100 text-center">
        <h1 className="text-4xl font-bold mb-4">Welcome to FreshCart</h1>
        <p className="text-lg text-gray-700 max-w-2xl">
          Discover the best fashion — clothes, shoes, and bags — at unbeatable prices!
        </p>
      </div>

      <div className="max-w-6xl mx-auto py-12 px-6">
        <h2 className="text-3xl font-bold mb-8 text-center">Our Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {products.map(product => (
            <div key={product.id} className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition relative">
              <button
                onClick={() => toggleWishlist(product)}
                className="absolute top-2 right-2 text-gray-400 hover:text-red-600"
              >
                {wishlist.find(p => p.id === product.id) ? "❤️" : "🤍"}
              </button>
              <Image
                src={product.img}
                alt={product.name}
                width={250}
                height={250}
                className="rounded mx-auto object-cover"
              />
              <h3 className="mt-4 text-lg font-semibold text-center">{product.name}</h3>
              <div className="mt-4 text-center">
                <button
                  onClick={() => addToCart(product)}
                  className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>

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
