"use client";

import Navbar from "../../../components/Navbar";
import Image from "next/image";

export default function CategoriesPage() {
  const categories = [
    { name: "Music", img: "https://via.placeholder.com/250x250?text=Music" },
    { name: "Men's Fashion", img: "https://via.placeholder.com/250x250?text=Men's+Fashion" },
    { name: "Women's Fashion", img: "https://via.placeholder.com/250x250?text=Women's+Fashion" },
    { name: "Supermarket", img: "https://via.placeholder.com/250x250?text=Supermarket" },
    { name: "Baby & Toys", img: "https://via.placeholder.com/250x250?text=Baby+%26+Toys" },
    { name: "Home", img: "https://via.placeholder.com/250x250?text=Home" },
    { name: "Books", img: "https://via.placeholder.com/250x250?text=Books" },
    { name: "Beauty & Health", img: "https://via.placeholder.com/250x250?text=Beauty+%26+Health" },
    { name: "Mobiles", img: "https://via.placeholder.com/250x250?text=Mobiles" },
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="max-w-6xl mx-auto py-12 px-6">
        

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {categories.map((category, index) => (
            <div key={index} className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition flex flex-col items-center">
              <Image
                src={category.img}
                alt={category.name}
                width={250}
                height={250}
                className="rounded mb-4"
              />
              <h2 className="text-lg font-semibold">{category.name}</h2>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
