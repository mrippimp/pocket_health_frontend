"use client";

import { FC, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button, useDisclosure } from "@heroui/react";
import { useAuth, useUser } from "@clerk/nextjs";

import Loading from "@/components/loadings/Loading";
import axiosInstance from "@/config/axiosConfig";
import AddUserForm from "././components/AddUserForm";
import DefaultTable from "@/components/ui/tables/DefaultTable";
import PlusIcon from "@/components/icons/PlusIcon";
import LeftArrowIcon from "@/components/icons/LeftArrowIcon";
import ViewModal from "./components/ViewModal";
import DeletionModal from "./components/DeletionModal";
import UpdateModal from "./components/UpdateModal";
import AdminEDFModal from "@/components/ui/modals/AdminEDFModal";
import AdminRoute from "@/app/HOC/AdminRoute";
import { disallowedOrgs } from "@/config/disallowedOrgs";

type UserId = string;

const UserPage: FC = () => {
  const { user } = useUser();
  const [addUserForm, setAddUserForm] = useState(false);
  const [userId, setUserId] = useState<UserId | null>(null);

  const adminOrg = user?.organizationMemberships[0]?.organization?.name || "";

  // Modal disclosures
  const viewModalDisclosure = useDisclosure();
  const deleteModalDisclosure = useDisclosure();
  const updateModalDisclosure = useDisclosure();
  const EDFModalDisclosure = useDisclosure();
  const { getToken } = useAuth();

  const { data: users, isLoading } = useQuery({
    queryKey: ["users"],
    queryFn: async () => {
      const token = await getToken();

      const res = await axiosInstance.get("/user", {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      return res.data.users;
    },
  });

  if (isLoading) {
    return <Loading />;
  }

  const addUserHandler = () => {
    setAddUserForm((prev) => !prev);
  };

  const onViewHandler = (id: UserId) => {
    setUserId(id);

    viewModalDisclosure.onOpen();
  };

  const onEditHandler = (id: UserId) => {
    setUserId(id);

    updateModalDisclosure.onOpen();
  };

  const onDeleteHandler = (id: UserId) => {
    setUserId(id);

    deleteModalDisclosure.onOpen();
  };

  const onViewEDFHandler = (id: UserId) => {
    setUserId(id);

    EDFModalDisclosure.onOpen();
  };

  return (
    <AdminRoute disallowedOrg={disallowedOrgs.user}>
      <ViewModal
        size="2xl"
        isOpen={viewModalDisclosure.isOpen}
        onOpenChange={viewModalDisclosure.onOpenChange}
        userId={userId}
      />
      <DeletionModal
        isOpen={deleteModalDisclosure.isOpen}
        onOpenChange={deleteModalDisclosure.onOpenChange}
        userId={userId}
      />
      <UpdateModal
        size="2xl"
        isOpen={updateModalDisclosure.isOpen}
        onOpenChange={updateModalDisclosure.onOpenChange}
        userId={userId}
      />
      <AdminEDFModal
        isOpen={EDFModalDisclosure.isOpen}
        onOpenChange={EDFModalDisclosure.onOpenChange}
        userId={userId}
      />
      <div className="flex flex-col">
        <h1 className="mb-6 text-2xl font-bold">Policy Holder</h1>

        <div className="flex flex-col w-10/12 mx-auto">
          <Button
            isDisabled={true}
            color="primary"
            className="mb-5 ml-auto"
            onPress={addUserHandler}
            size="sm"
            endContent={addUserForm ? null : <PlusIcon className="w-4 h-4" />}
            startContent={
              addUserForm ? <LeftArrowIcon className={"w-4 h-4"} /> : null
            }
          >
            {addUserForm ? "Back to Table" : "Add Policy Holder"}
          </Button>
          {addUserForm ? (
            <AddUserForm addUserHandler={addUserHandler} />
          ) : (
            <DefaultTable
              datas={users}
              totalLabel="Policy Holders"
              searchLabel="Search by name & employer..."
              searchField="employer"
              headerColumns={[
                { id: "fullName", name: "Policy Holder Name", sortable: true },
                { id: "dateOfBirth", name: "Date of Birth" },
                { id: "employer", name: "Employer" },
                { id: "email", name: "Email Address" },
                { id: "contactNumber", name: "Contact Number" },
                { id: "actions", name: "Actions" },
              ]}
              cellRenderer={(item, columnKey) => {
                if (columnKey === "fullName") {
                  return `${item.firstName || ""} ${
                    item.lastName || ""
                  }`.trim();
                }
                if (columnKey === "employer") {
                  return item.employer?.name;
                }
                if (columnKey === "dateOfBirth") {
                  return new Date(item.dateOfBirth).toLocaleDateString(
                    "en-US",
                    {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    }
                  );
                }
                return undefined;
              }}
              onViewHandler={onViewHandler}
              onEditHandler={onEditHandler}
              onDeleteHandler={onDeleteHandler}
              onViewEDFHandler={onViewEDFHandler}
              showEdit={adminOrg === "Inlife" ? false : true}
              showDelete={!adminOrg ? true : false}
              showExportCSV={true}
            />
          )}
        </div>
      </div>
    </AdminRoute>
  );
};

export default UserPage;
