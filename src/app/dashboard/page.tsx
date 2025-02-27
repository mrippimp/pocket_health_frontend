"use client";

import axiosInstance from "@/config/axiosConfig";
import { useQuery } from "@tanstack/react-query";
import { redirect } from "next/navigation";
import { FC } from "react";
import KYC from "../kyc/page";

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

  const {
    data: currentUser,
    isLoading,
    // isError,
  } = useQuery({
    queryKey: ["currentUser"],
    queryFn: async () => {
      const res = await axiosInstance.post("/users/isKYCVerified", email);

      return res.data;
    },
  });
  console.log(currentUser?.exists);
  console.log("user:", user);
  if (userType === "admin") {
    redirect("/admin");
  }

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (!currentUser?.exists) {
    return <KYC email={email} firstName={firstName} lastName={lastName} />;
  }

  // if (isError) {
  //   redirect(
  //     `/kyc?email=${encodedEmail}&firstName=${encodedFirstName}&lastName=${encodedLastName}`
  //   );
  // }

  return (
    <div className="flex justify-center h-screen mx-16">
      <span className="flex flex-col items-center gap-2">
        {/* Welcome {currentUser.firstName} {currentUser.lastName}
        <span className="text-sm">Your Email Address: {email}</span> */}
      </span>
    </div>
  );
};

export default Dashboard;
