"use client";

import Loading from "@/components/loadings/Loading";
import axiosInstance from "@/config/axiosConfig";
import { useAuth, useUser } from "@clerk/nextjs";
import { useQuery } from "@tanstack/react-query";
import { FC } from "react";
import MembersTable from "./components/MembersTable";

const DashboardPage: FC = () => {
  const { user } = useUser();
  const { getToken } = useAuth();

  const orgName = user?.organizationMemberships[0]?.organization?.name;
  const { data: members, isLoading } = useQuery({
    queryKey: ["members"],
    queryFn: async () => {
      const token = await getToken();

      const res = await axiosInstance.get("/user/members", {
        params: { employer: orgName },
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      return res.data.members;
    },
  });

  if (isLoading) {
    return <Loading />;
  }

  return (
    <div className="flex flex-col">
      <h1 className="text-2xl font-bold mb-6">
        Dashboard {orgName ? `for ${orgName}` : ""}
      </h1>

      <div className="flex flex-col w-10/12 mx-auto mt-10">
        {!members ? (
          <p className="mx-auto">No members found.</p>
        ) : (
          <MembersTable members={members} />
        )}
      </div>
    </div>
  );
};

export default DashboardPage;
