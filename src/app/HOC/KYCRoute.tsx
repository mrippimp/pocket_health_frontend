"use server";

import { FC, ReactNode } from "react";
import { currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

interface KYCRouteProps {
  children: ReactNode;
}

const KYCRoute: FC<KYCRouteProps> = async ({ children }) => {
  const user = await currentUser();
  const userType = user?.emailAddresses[0]?.verification?.strategy;

  if (userType !== "admin") {
    redirect("/");
  }

  return <>{children}</>;
};

export default KYCRoute;
