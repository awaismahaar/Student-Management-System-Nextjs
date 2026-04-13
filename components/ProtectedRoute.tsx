"use client";

import { useRouter } from "next/navigation";
import { useAuth } from "@/context/useAuth";
import { useEffect } from "react";

export default function ProtectedRoute({
  children,
}: {
  children: React.ReactNode;
}) {
  const authContext = useAuth();
  const { user, loading } = authContext;

  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.replace("/auth/login"); // replace so back button doesn't return to protected page
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="flex items-center justify-center w-full h-screen">
        <div className="spinner" />
      </div>
    );
  }
  // Block render if no user (redirect is in progress via useEffect)
  if (!loading && !user) {
    return (
      <div className="flex items-center justify-center w-full h-screen">
        <div className="spinner" />
      </div>
    );
  }

  return <>{children}</>;
}
