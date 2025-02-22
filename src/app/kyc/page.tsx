"use client";

import KYCCard from "@/components/ui/KYCCard";
import { useSearchParams } from "next/navigation";

const KYC = () => {
  const searchParams = useSearchParams();
  const email = searchParams.get("email");
  const firstName = searchParams.get("firstName");
  const lastName = searchParams.get("lastName");

  if (!email || !firstName || !lastName) {
    return <div>Invalid URL</div>;
  }

  return (
    <div className="flex justify-center py-10">
      <KYCCard email={email} firstName={firstName} lastName={lastName} />
    </div>
  );
};

export default KYC;
