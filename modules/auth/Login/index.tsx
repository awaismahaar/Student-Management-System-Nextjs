"use client";

import { useAuth } from "@/context/useAuth";
import { loginSchema } from "@/lib/schemas";
import { loadUsers } from "@/utils/users";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";

const LoginModule = () => {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const { user, loading , login} = useAuth();
  const router = useRouter();

  useEffect(() => {
    // If user already logged in, send to dashboard
    if (!loading && user) {
      router.replace("/dashboard");
    }
  }, [user, loading, router]);

  // Don't flash the login form if user is already authed
  if (loading || user) {
    return (
      <div className="flex items-center justify-center w-full h-screen">
        <div className="spinner" />
      </div>
    );
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const result = loginSchema.safeParse(data);

    if (!result.success) {
      const flat = result.error.flatten().fieldErrors;
      setErrors(
        Object.fromEntries(
          Object.entries(flat).map(([k, v]) => [k, v?.[0] ?? ""]),
        ),
      );
      return;
    }

    // Match against stored users
    const user = loadUsers().find(
      (u) =>
        u.email === result.data.email && u.password === result.data.password,
    );

    if (!user) {
      toast.error("Invalid email or password");
      return;
    }
    login(user);
    setErrors({});
    toast.success("Login successful!");
    router.replace("/dashboard");
  }
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold text-center mb-6">Login</h2>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {errors.email && <p className="text-red-500">{errors.email}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Password</label>
            <input
              type="password"
              name="password"
              placeholder="Enter password"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {errors.password && (
              <p className="text-red-500">{errors.password}</p>
            )}
          </div>
          <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
            Login
          </button>
          <p className="text-sm text-center">
            Don&apos;t have an account?
            <Link href="/auth/register" className="text-blue-600 font-medium">
              Register
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default LoginModule;
