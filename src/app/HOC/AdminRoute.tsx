"use client";

import { useUser } from "@clerk/nextjs";
import { redirect } from "next/navigation";
import { FC, ReactNode } from "react";
import Loading from "@/components/loadings/Loading";
import ForbiddenAccess403 from "@/components/ui/errors/ForbiddenAccess403";

interface AdminRouteProps {
  children: ReactNode;
  disallowedOrg?: string[];
}

const AdminRoute: FC<AdminRouteProps> = ({ children, disallowedOrg }) => {
  const { user, isLoaded } = useUser();

  const userType = user?.emailAddresses[0]?.verification?.strategy;
  const adminOrg = user?.organizationMemberships[0]?.organization?.name || null;

  if (!isLoaded) {
    return <Loading />;
  }

  if (adminOrg && disallowedOrg?.includes(adminOrg)) {
    return <ForbiddenAccess403 />;
  }

  if (userType !== "admin" && !adminOrg) {
    redirect("/");
  }

  return <>{children}</>;
};

export default AdminRoute;
