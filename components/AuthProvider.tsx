"use client";
import React, { createContext, useContext, useState, ReactNode } from "react";

type User = {
  name: string;
  email: string;
  password: string;
  phone: string;
};

type AuthContextType = {
  user: User | null;
  login: (email: string, password: string) => boolean;
  logout: () => void;
  register: (data: {
    name: string;
    email: string;
    password: string;
    rePassword: string;
    phone: string;
  }) => boolean;
};

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  const login = (email: string, password: string) => {
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const existingUser = users.find(
      (u: User) => u.email === email && u.password === password
    );

    if (existingUser) {
      setUser(existingUser);
      return true;
    }
    return false; // incorrect email or password
  };

  const logout = () => {
    setUser(null);
  };

  const register = ({
    name,
    email,
    password,
    rePassword,
    phone,
  }: {
    name: string;
    email: string;
    password: string;
    rePassword: string;
    phone: string;
  }) => {
    if (!name || !email || !password || !rePassword || !phone) {
      return false;
    }

    if (password !== rePassword) {
      return false; // passwords not matching
    }

    const users = JSON.parse(localStorage.getItem("users") || "[]");

    const existingUser = users.find((u: User) => u.email === email);
    if (existingUser) {
      return false; // email already exists
    }

    users.push({ name, email, password, phone });
    localStorage.setItem("users", JSON.stringify(users));
    return true;
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
