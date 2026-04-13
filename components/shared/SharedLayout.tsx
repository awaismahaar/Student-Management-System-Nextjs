"use client";

import React, { useState } from "react";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/useAuth";
import toast from "react-hot-toast";

const SharedLayout = ({ children }: { children: React.ReactNode }) => {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const authUser = useAuth();
  const { logout: logoutUser} = authUser;

  function logout() {
    logoutUser();
    router.replace("/auth/login");
    toast.success("Logged out successfully");
  }
  return (
    <>
      <Sidebar open={open} setOpen={setOpen} />
      <div className="sm:ml-64">
        <Navbar setOpen={setOpen} user={authUser.user!} logout={logout} />
        <div className="px-4 py-8">{children}</div>
      </div>
    </>
  );
};

export default SharedLayout;
