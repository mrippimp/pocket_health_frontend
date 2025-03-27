"use client";

import { FC } from "react";
import { useQuery } from "@tanstack/react-query";

import Loading from "@/components/loadings/Loading";
import { useAuth } from "@clerk/nextjs";
import axiosInstance from "@/config/axiosConfig";

const DomainPage: FC = () => {
  const { getToken } = useAuth();

  const { data: domains, isLoading } = useQuery({
    queryKey: ["domain"],
    queryFn: async () => {
      const token = await getToken();

      const res = await axiosInstance.get("/domain", {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      return res.data.domains;
    },
  });

  if (isLoading) {
    return <Loading />;
  }
  // console.log(domains[0].name);
  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Domain</h1>
    </div>
  );
};

export default DomainPage;
