"use client";

import { FC, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@heroui/react";
import { useAuth } from "@clerk/nextjs";

import Loading from "@/components/loadings/Loading";
import axiosInstance from "@/config/axiosConfig";
import ViewDomainTable from "./components/ViewDomainTable";
import AddDomainForm from "./components/AddDomainForm";

const DomainPage: FC = () => {
  const [addDomainForm, setAddDomainForm] = useState(false);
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

  const addDomainHandler = () => {
    setAddDomainForm((prev) => !prev);
  };

  return (
    <div className="flex flex-col">
      <h1 className="text-2xl font-bold mb-6">Domain</h1>

      <div className="flex flex-col w-10/12 mx-auto">
        <Button
          color="primary"
          className="ml-auto mb-5"
          onPress={addDomainHandler}
        >
          {addDomainForm ? "Back to Table" : "Add Domain"}
        </Button>
        {addDomainForm ? (
          <AddDomainForm />
        ) : (
          <ViewDomainTable domains={domains} />
        )}
      </div>
    </div>
  );
};

export default DomainPage;
