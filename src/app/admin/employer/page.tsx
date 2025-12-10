"use client";

import { FC, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button, useDisclosure } from "@heroui/react";
import { useAuth, useUser } from "@clerk/nextjs";

import Loading from "@/components/loadings/Loading";
import axiosInstance from "@/config/axiosConfig";
import AddEmployerForm from "././components/AddEmployerForm";
import DefaultTable from "@/components/ui/tables/DefaultTable";
import PlusIcon from "@/components/icons/PlusIcon";
import LeftArrowIcon from "@/components/icons/LeftArrowIcon";
import ViewModal from "./components/ViewModal";
import DeletionModal from "./components/DeletionModal";
import UpdateModal from "./components/UpdateModal";
import AdminRoute from "@/app/HOC/AdminRoute";
import { disallowedOrgs } from "@/config/disallowedOrgs";

type EmployerId = string;

const EmployerPage: FC = () => {
  const { user } = useUser();
  const [addEmployerForm, setAddEmployerForm] = useState(false);
  const [employerId, setEmployerId] = useState<EmployerId | null>(null);

  const adminOrg = user?.organizationMemberships[0]?.organization?.name || "";

  // Modal disclosures
  const viewModalDisclosure = useDisclosure();
  const deleteModalDisclosure = useDisclosure();
  const updateModalDisclosure = useDisclosure();
  const { getToken } = useAuth();

  const { data: employers, isLoading } = useQuery({
    queryKey: ["employers"],
    queryFn: async () => {
      const token = await getToken();

      const res = await axiosInstance.get("/employer", {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      return res.data.employers;
    },
  });

  if (isLoading) {
    return <Loading />;
  }

  const addEmployerHandler = () => {
    setAddEmployerForm((prev) => !prev);
  };

  const onViewHandler = (id: EmployerId) => {
    setEmployerId(id);

    viewModalDisclosure.onOpen();
  };

  const onEditHandler = (id: EmployerId) => {
    setEmployerId(id);

    updateModalDisclosure.onOpen();
  };

  const onDeleteHandler = (id: EmployerId) => {
    setEmployerId(id);

    deleteModalDisclosure.onOpen();
  };

  return (
    <AdminRoute disallowedOrg={disallowedOrgs.employer}>
      <ViewModal
        isOpen={viewModalDisclosure.isOpen}
        onOpenChange={viewModalDisclosure.onOpenChange}
        employerId={employerId}
      />
      <DeletionModal
        isOpen={deleteModalDisclosure.isOpen}
        onOpenChange={deleteModalDisclosure.onOpenChange}
        employerId={employerId}
      />
      <UpdateModal
        isOpen={updateModalDisclosure.isOpen}
        onOpenChange={updateModalDisclosure.onOpenChange}
        employerId={employerId}
      />
      <div className="flex flex-col">
        <h1 className="mb-6 text-2xl font-bold">Employer</h1>

        <div className="flex flex-col w-10/12 mx-auto">
          <Button
            color="primary"
            className="mb-5 ml-auto"
            onPress={addEmployerHandler}
            size="sm"
            endContent={
              addEmployerForm ? null : <PlusIcon className="w-4 h-4" />
            }
            startContent={
              addEmployerForm ? <LeftArrowIcon className={"w-4 h-4"} /> : null
            }
          >
            {addEmployerForm ? "Back to Table" : "Add Employer"}
          </Button>
          {addEmployerForm ? (
            <AddEmployerForm addEmployerHandler={addEmployerHandler} />
          ) : (
            <DefaultTable
              datas={employers}
              totalLabel="Employers"
              searchLabel="Search by name..."
              headerColumns={[
                { id: "name", name: "Employer Name", sortable: true },
                { id: "userLimit", name: "User Limit", sortable: true },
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

export default EmployerPage;
