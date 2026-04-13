"use client";

import DashboardProfile from "@/components/Home/DashboardProfile";
import { useAuth } from "@/context/useAuth";

const HomeModule = () => {
  const authUser = useAuth();

  return (
    <>
      <DashboardProfile user={authUser.user!} />
    </>
  );
};

export default HomeModule;
