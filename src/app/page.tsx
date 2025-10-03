"use client";

import React from "react";
import { AuthProvider } from "../../components/AuthProvider";
import Navbar from "../../components/Navbar";
import AuthCard from "../../components/AuthCard";

export default function Home() {
  return (
    <AuthProvider>
      <div className="min-h-screen flex flex-col bg-gray-50">
        <Navbar />

        <div className="flex flex-1 items-start justify-center">
          <AuthCard />
        </div>
      </div>
    </AuthProvider>
  );
}

