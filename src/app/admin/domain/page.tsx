"use client";

import { FC, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button, useDisclosure } from "@heroui/react";
import { useAuth } from "@clerk/nextjs";

import Loading from "@/components/loadings/Loading";
import axiosInstance from "@/config/axiosConfig";
import AddDomainForm from "./components/AddDomainForm";
import DefaultTable from "@/components/ui/tables/DefaultTable";
import PlusIcon from "@/components/icons/PlusIcon";
import LeftArrowIcon from "@/components/icons/LeftArrowIcon";
import ViewModal from "./components/ViewModal";

type DomainId = string;

const DomainPage: FC = () => {
  const [addDomainForm, setAddDomainForm] = useState(false);
  const [domainId, setDomainId] = useState<DomainId | null>(null);
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  const { getToken } = useAuth();

  const { data: domains, isLoading } = useQuery({
    queryKey: ["domains"],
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

  const onViewHandler = (id: DomainId) => {
    setDomainId(id);

    onOpen();
  };

  const onEditHandler = (id: DomainId) => {
    console.log("Edit: ", id);
  };

  const onDeleteHandler = (id: DomainId) => {
    console.log("Delete: ", id);
  };

  return (
    <>
      <ViewModal
        isOpen={isOpen}
        onOpenChange={onOpenChange}
        domainId={domainId}
      />
      <div className="flex flex-col">
        <h1 className="text-2xl font-bold mb-6">Domain</h1>

        <div className="flex flex-col w-10/12 mx-auto">
          <Button
            color="primary"
            className="ml-auto mb-5"
            onPress={addDomainHandler}
            size="sm"
            endContent={addDomainForm ? null : <PlusIcon className="w-4 h-4" />}
            startContent={
              addDomainForm ? <LeftArrowIcon className={"w-4 h-4"} /> : null
            }
          >
            {addDomainForm ? "Back to Table" : "Add Domain"}
          </Button>
          {addDomainForm ? (
            <AddDomainForm addDomainHandler={addDomainHandler} />
          ) : (
            <DefaultTable
              datas={domains}
              totalLabel="Domains"
              headerColumns={[
                { id: "name", name: "Name", sortable: true },
                { id: "actions", name: "Actions" },
              ]}
              onViewHandler={onViewHandler}
              onEditHandler={onEditHandler}
              onDeleteHandler={onDeleteHandler}
            />
          )}
        </div>
      </div>
    </>
  );
};

export default DomainPage;
