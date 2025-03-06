"use server";

import { FC, ReactNode } from "react";
import { currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

interface DashboardRouteProps {
  children: ReactNode;
}

const DashboardRoute: FC<DashboardRouteProps> = async ({ children }) => {
  const user = await currentUser();
  const userType = user?.emailAddresses[0]?.verification?.strategy;

  if (userType === "admin") {
    redirect("/");
  }

  return <>{children}</>;
};

export default DashboardRoute;
