"use client";

import { FC } from "react";
import { useUser } from "@clerk/nextjs";
import HarayaDashboard from "./components/HarayaDashboard";
import AdminDashboard from "./components/AdminDashboard";

const DashboardPage: FC = () => {
  const { user } = useUser();

  const orgName = user?.organizationMemberships[0]?.organization?.name;

  return (
    <div className="flex flex-col">
      <h1 className="text-2xl font-bold mb-6">
        Dashboard {orgName ? `for ${orgName}` : ""}
      </h1>

      <div className="flex flex-col w-10/12 mx-auto mt-10">
        {orgName === "Haraya" ? (
          <HarayaDashboard />
        ) : (
          <AdminDashboard orgName={orgName} />
        )}
      </div>
    </div>
  );
};

export default DashboardPage;
