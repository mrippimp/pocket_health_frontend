"use client";

import axiosInstance from "@/config/axiosConfig";
import { useQuery } from "@tanstack/react-query";
import { redirect } from "next/navigation";
import { FC } from "react";
import KYC from "../kyc/page";
import Loading from "../components/loadings/Loading";
import Link from "next/link";

interface DashboardProps {
  user: User;
}

interface User {
  firstName: string;
  lastName: string;
  emailAddresses: Array<EmailAddress>;
}

interface EmailAddress {
  emailAddress: string;
  verification: Verification;
}

interface Verification {
  strategy: string;
}

const Dashboard: FC<DashboardProps> = ({ user }) => {
  const email = user.emailAddresses[0].emailAddress;
  const userType = user.emailAddresses[0].verification.strategy;
  const { firstName, lastName } = user;

  const { data: currentUser, isLoading } = useQuery({
    queryKey: ["currentUser"],
    queryFn: async () => {
      const res = await axiosInstance.post("/user/isKYCVerified", { email });

      return res.data;
    },
  });

  if (userType === "admin") {
    redirect("/admin");
  }

  if (isLoading) {
    return <Loading />;
  }

  return (
    <>
      {!currentUser?.exists ? (
        <KYC email={email} firstName={firstName} lastName={lastName} />
      ) : (
        <div className="flex justify-between h-screen items-center mx-96">
          <span className="flex flex-col items-center gap-2">
            <Link href="https://novahealth.ph/" target="_blank">
              Nova Health
            </Link>
          </span>
          <span className="flex flex-col items-center gap-2">
            <Link href="https://www.insularlife.com.ph/" target="_blank">
              Inlife
            </Link>
          </span>
        </div>
      )}
    </>
  );
};

export default Dashboard;
