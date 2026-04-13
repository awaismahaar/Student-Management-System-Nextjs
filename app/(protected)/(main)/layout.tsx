import SharedLayout from "@/components/shared/SharedLayout";
import React from "react";

const layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      <SharedLayout>{children}</SharedLayout>
    </>
  );
};

export default layout;
