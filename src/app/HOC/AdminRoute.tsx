"use server";

import { currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { FC, ReactNode } from "react";

interface AdminRouteProps {
  children: ReactNode;
}

const AdminRoute: FC<AdminRouteProps> = async ({ children }) => {
  const user = await currentUser();
  const userType = user?.emailAddresses[0]?.verification?.strategy;

  if (userType !== "admin") {
    redirect("/");
  }
  return <>{children}</>;
};

export default AdminRoute;
