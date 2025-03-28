"use client";

import { FC } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  Table,
  TableHeader,
  TableColumn,
  TableBody,
  TableRow,
  TableCell,
  Button,
} from "@heroui/react";

import Loading from "@/components/loadings/Loading";
import { useAuth } from "@clerk/nextjs";
import axiosInstance from "@/config/axiosConfig";

interface DomainPageProps {
  _id: string;
  name: string;
}

const DomainPage: FC = () => {
  const { getToken } = useAuth();

  const { data: domains, isLoading } = useQuery<DomainPageProps[]>({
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

  return (
    <div className="flex flex-col">
      <h1 className="text-2xl font-bold mb-6">Domain</h1>

      {/* <div className="flex justify-end mb-4">
        <Button color="primary">Add Domain</Button>
      </div> */}

      <div className="flex flex-col w-10/12 mx-auto">
        <Button color="primary" className="ml-auto mb-5">
          Add Domain
        </Button>
        <Table isStriped isCompact aria-label="Domain Table">
          <TableHeader>
            <TableColumn>Domain Name</TableColumn>
            <TableColumn>Action</TableColumn>
          </TableHeader>
          {domains?.length === 0 ? (
            <TableBody emptyContent={"No rows to display."}>{[]}</TableBody>
          ) : (
            <TableBody items={domains}>
              {(item: DomainPageProps) => (
                <TableRow key={item._id}>
                  <TableCell>{item.name}</TableCell>
                  <TableCell>Action Button</TableCell>
                </TableRow>
              )}
            </TableBody>
          )}
        </Table>
      </div>
    </div>
  );
};

export default DomainPage;
