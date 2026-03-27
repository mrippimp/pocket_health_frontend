import { FC } from "react";
import { useAuth } from "@clerk/nextjs";
import Loading from "@/components/loadings/Loading";
import axiosInstance from "@/config/axiosConfig";
import { useQuery } from "@tanstack/react-query";

import { Button } from "@heroui/react";
import Link from "next/link";
import MembersTable from "./MembersTable";

interface AdminDashboardProps {
  orgName?: string;
}

const AdminDashboard: FC<AdminDashboardProps> = ({ orgName }) => {
  const { getToken } = useAuth();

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

  // Sort members by last name without mutating the original array
  const sortedMembersByLastName = members
    ? [...members].sort((a, b) => a.lastName.localeCompare(b.lastName))
    : undefined;
  return (
    <>
      {orgName && orgName !== "Pocketlabs" && (
        <Button
          color="primary"
          className="mb-5 ml-auto"
          onPress={() => {}}
          size="sm"
        >
          <Link href="/">Member&apos;s Dashboard</Link>
        </Button>
      )}
      {!members ? (
        <p className="mx-auto">No members found.</p>
      ) : (
        <MembersTable members={sortedMembersByLastName} />
      )}
    </>
  );
};

export default AdminDashboard;
