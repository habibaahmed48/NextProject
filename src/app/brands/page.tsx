"use client";

import Navbar from "../../../components/Navbar";
import Image from "next/image";

export default function BrandsPage() {

  const brands = [
    "Nike", "Sony", "Fresh", "Adidas", "Apple", "Samsung", "Puma", "Reebok",
    "Under Armour", "LG", "Dell", "HP", "Canon", "Microsoft", "Asics", "Gucci",
    "Prada", "Chanel", "Levi's", "Ray-Ban", "Fendi", "Vans", "Fila", "Bosch",
    "Rolex", "Cartier", "Huawei", "Lenovo", "Panasonic", "New Balance", "Converse", "H&M",
    "Zara", "Uniqlo", "Timberland", "Columbia", "Lacoste", "Fila", "Balenciaga", "Tommy Hilfiger"
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="max-w-6xl mx-auto py-12 px-6">
        <h1 className="text-3xl font-bold mb-8 text-center text-green-600">ALL Brands</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {brands.map((brand, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow flex items-center justify-center h-32">
              {/* الصورة عبارة عن نص العلامة التجارية */}
              <span className="text-xl font-semibold">{brand}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
