"use client";

import { useUser } from "@clerk/nextjs";
import { redirect } from "next/navigation";
import { FC, ReactNode } from "react";
import Loading from "@/components/loadings/Loading";

interface AdminRouteProps {
  children: ReactNode;
}

const UserRoute: FC<AdminRouteProps> = ({ children }) => {
  const { user, isLoaded } = useUser();

  const orgName = user?.organizationMemberships[0]?.organization?.name;
  const userType = user?.emailAddresses[0]?.verification?.strategy;

  if (!isLoaded) {
    return <Loading />;
  }

  if (userType === "admin" && !orgName) {
    redirect("/");
  }

  return <>{children}</>;
};

export default UserRoute;
