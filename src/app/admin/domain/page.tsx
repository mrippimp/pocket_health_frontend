"use client";

import { FC, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button, useDisclosure } from "@heroui/react";
import { useAuth, useUser } from "@clerk/nextjs";

import Loading from "@/components/loadings/Loading";
import axiosInstance from "@/config/axiosConfig";
import AddDomainForm from "./components/AddDomainForm";
import DefaultTable from "@/components/ui/tables/DefaultTable";
import PlusIcon from "@/components/icons/PlusIcon";
import LeftArrowIcon from "@/components/icons/LeftArrowIcon";
import ViewModal from "./components/ViewModal";
import DeletionModal from "./components/DeletionModal";
import UpdateModal from "./components/UpdateModal";
import AdminRoute from "@/app/HOC/AdminRoute";
import { disallowedOrgs } from "@/config/disallowedOrgs";

type DomainId = string;

const DomainPage: FC = () => {
  const { user } = useUser();
  const [addDomainForm, setAddDomainForm] = useState(false);
  const [domainId, setDomainId] = useState<DomainId | null>(null);

  const adminOrg = user?.organizationMemberships[0]?.organization?.name || "";

  // Modal disclosures
  const viewModalDisclosure = useDisclosure();
  const deleteModalDisclosure = useDisclosure();
  const updateModalDisclosure = useDisclosure();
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

    viewModalDisclosure.onOpen();
  };

  const onEditHandler = (id: DomainId) => {
    setDomainId(id);

    updateModalDisclosure.onOpen();
  };

  const onDeleteHandler = (id: DomainId) => {
    setDomainId(id);

    deleteModalDisclosure.onOpen();
  };

  return (
    <AdminRoute disallowedOrg={disallowedOrgs.domain}>
      <ViewModal
        isOpen={viewModalDisclosure.isOpen}
        onOpenChange={viewModalDisclosure.onOpenChange}
        domainId={domainId}
      />
      <DeletionModal
        isOpen={deleteModalDisclosure.isOpen}
        onOpenChange={deleteModalDisclosure.onOpenChange}
        domainId={domainId}
      />
      <UpdateModal
        isOpen={updateModalDisclosure.isOpen}
        onOpenChange={updateModalDisclosure.onOpenChange}
        domainId={domainId}
      />
      <div className="flex flex-col">
        <h1 className="mb-6 text-2xl font-bold">Domain</h1>

        <div className="flex flex-col w-10/12 mx-auto">
          <Button
            color="primary"
            className="mb-5 ml-auto"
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
              searchLabel="Search by name..."
              headerColumns={[
                { id: "name", name: "Name", sortable: true },
                { id: "actions", name: "Actions" },
              ]}
              onViewHandler={onViewHandler}
              onEditHandler={onEditHandler}
              onDeleteHandler={onDeleteHandler}
              showEdit={!adminOrg ? true : false}
              showDelete={!adminOrg ? true : false}
            />
          )}
        </div>
      </div>
    </AdminRoute>
  );
};

export default DomainPage;
