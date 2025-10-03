"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const isLoggedIn = true; // عدلي ده حسب حالة login الحقيقية

  if (!isLoggedIn) return null; // لو مش logged in، Navbar مش هيظهر

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="text-2xl font-bold text-green-600">
              FreshCart
            </Link>
          </div>

          {/* Menu for large screens */}
          <div className="hidden md:flex space-x-6">
            <Link href="/">Home</Link>
            <Link href="/cart">Cart</Link>
            <Link href="/wishlist">Wish List</Link>
            <Link href="/products">Products</Link>
            <Link href="/categories">Categories</Link>
            <Link href="/brands">Brands</Link>
          </div>

          {/* Hamburger for small screens */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 focus:outline-none"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d={
                    isOpen
                      ? "M6 18L18 6M6 6l12 12"
                      : "M4 6h16M4 12h16M4 18h16"
                  }
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden mt-2 space-y-2 px-2 pb-3">
            <Link href="/" className="block px-3 py-2 rounded-md hover:bg-green-100">
              Home
            </Link>
            <Link href="/cart" className="block px-3 py-2 rounded-md hover:bg-green-100">
              Cart
            </Link>
            <Link href="/wishlist" className="block px-3 py-2 rounded-md hover:bg-green-100">
              Wish List
            </Link>
            <Link href="/products" className="block px-3 py-2 rounded-md hover:bg-green-100">
              Products
            </Link>
            <Link href="/categories" className="block px-3 py-2 rounded-md hover:bg-green-100">
              Categories
            </Link>
            <Link href="/brands" className="block px-3 py-2 rounded-md hover:bg-green-100">
              Brands
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
