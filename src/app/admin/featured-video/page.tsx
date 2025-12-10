"use client";

import { FC, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button, useDisclosure } from "@heroui/react";
import { useAuth, useUser } from "@clerk/nextjs";

import Loading from "@/components/loadings/Loading";
import axiosInstance from "@/config/axiosConfig";
import AddFeaturedVideoForm from "./components/AddFeaturedVideoForm";
import DefaultTable from "@/components/ui/tables/DefaultTable";
import PlusIcon from "@/components/icons/PlusIcon";
import LeftArrowIcon from "@/components/icons/LeftArrowIcon";
import ViewModal from "./components/ViewModal";
import DeletionModal from "./components/DeletionModal";
import UpdateModal from "./components/UpdateModal";
import AdminRoute from "@/app/HOC/AdminRoute";
import { disallowedOrgs } from "@/config/disallowedOrgs";

type FeaturedVideoId = string;

const FeaturedVideoPage: FC = () => {
  const { user } = useUser();
  const [addFeaturedVideoForm, setAddFeaturedVideoForm] = useState(false);
  const [featuredVideoId, setfeaturedVideoId] =
    useState<FeaturedVideoId | null>(null);

  const adminOrg = user?.organizationMemberships[0]?.organization?.name || "";

  // Modal disclosures
  const viewModalDisclosure = useDisclosure();
  const deleteModalDisclosure = useDisclosure();
  const updateModalDisclosure = useDisclosure();
  const { getToken } = useAuth();

  const { data: featuredVideos, isLoading } = useQuery({
    queryKey: ["featuredVideos"],
    queryFn: async () => {
      const token = await getToken();

      const res = await axiosInstance.get("/featured-video", {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      return res.data.featuredVideos;
    },
  });

  if (isLoading) {
    return <Loading />;
  }

  const addFeaturedVideoHandler = () => {
    setAddFeaturedVideoForm((prev) => !prev);
  };

  const onViewHandler = (id: FeaturedVideoId) => {
    setfeaturedVideoId(id);

    viewModalDisclosure.onOpen();
  };

  const onEditHandler = (id: FeaturedVideoId) => {
    setfeaturedVideoId(id);

    updateModalDisclosure.onOpen();
  };

  const onDeleteHandler = (id: FeaturedVideoId) => {
    setfeaturedVideoId(id);

    deleteModalDisclosure.onOpen();
  };

  return (
    <AdminRoute disallowedOrg={disallowedOrgs.featuredVideo}>
      <ViewModal
        isOpen={viewModalDisclosure.isOpen}
        onOpenChange={viewModalDisclosure.onOpenChange}
        featuredVideoId={featuredVideoId}
      />
      <DeletionModal
        isOpen={deleteModalDisclosure.isOpen}
        onOpenChange={deleteModalDisclosure.onOpenChange}
        featuredVideoId={featuredVideoId}
      />
      <UpdateModal
        isOpen={updateModalDisclosure.isOpen}
        onOpenChange={updateModalDisclosure.onOpenChange}
        featuredVideoId={featuredVideoId}
      />
      <div className="flex flex-col">
        <h1 className="mb-6 text-2xl font-bold">Featured Video</h1>

        <div className="flex flex-col w-10/12 mx-auto">
          <Button
            color="primary"
            className="mb-5 ml-auto"
            onPress={addFeaturedVideoHandler}
            size="sm"
            endContent={
              addFeaturedVideoForm ? null : <PlusIcon className="w-4 h-4" />
            }
            startContent={
              addFeaturedVideoForm ? (
                <LeftArrowIcon className={"w-4 h-4"} />
              ) : null
            }
          >
            {addFeaturedVideoForm ? "Back to Table" : "Add Featured Video"}
          </Button>
          {addFeaturedVideoForm ? (
            <AddFeaturedVideoForm
              addFeaturedVideoHandler={addFeaturedVideoHandler}
            />
          ) : (
            <DefaultTable
              datas={featuredVideos}
              totalLabel="Featured Videos"
              searchLabel="Search by domain name..."
              searchField="domain"
              headerColumns={[
                { id: "domain", name: "Domain Name", sortable: true },
                { id: "link", name: "Youtube Link" },
                { id: "actions", name: "Actions" },
              ]}
              cellRenderer={(item, columnKey) => {
                if (columnKey === "domain") {
                  return item.domain?.name;
                }
                return undefined;
              }}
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

export default FeaturedVideoPage;
