"use client";

import { useUser } from "@clerk/nextjs";
import { redirect } from "next/navigation";
import { FC, ReactNode } from "react";
import Loading from "@/app/components/loadings/Loading";

interface AdminRouteProps {
  children: ReactNode;
}

const AdminRoute: FC<AdminRouteProps> = ({ children }) => {
  const { user, isLoaded } = useUser();
  const userType = user?.emailAddresses[0]?.verification?.strategy;

  if (!isLoaded) {
    return <Loading />;
  }

  if (userType !== "admin") {
    redirect("/");
  }
  return <>{children}</>;
};

export default AdminRoute;
