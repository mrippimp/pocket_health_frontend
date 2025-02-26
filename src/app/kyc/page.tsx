"use client";

import { FC } from "react";
import KYCCard from "./components/KYCCard";
import { useSearchParams } from "next/navigation";
import NavBar from "@/app/components/NavBar";

const KYC: FC = () => {
  const searchParams = useSearchParams();
  const email = searchParams.get("email");
  const firstName = searchParams.get("firstName");
  const lastName = searchParams.get("lastName");

  if (!email || !firstName || !lastName) {
    return <div>Invalid URL</div>;
  }

  return (
    <div className="flex justify-center py-10">
      <NavBar />
      <KYCCard email={email} firstName={firstName} lastName={lastName} />
    </div>
  );
};

export default KYC;
