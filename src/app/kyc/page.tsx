"use client";

import { FC } from "react";
import KYCCard from "./components/KYCCard";

interface KYCProps {
  email: string;
  firstName: string;
  lastName: string;
}

const KYC: FC<KYCProps> = ({ email, firstName, lastName }) => {
  return (
    <div className="flex justify-center py-10">
      <KYCCard email={email} firstName={firstName} lastName={lastName} />
    </div>
  );
};

export default KYC;
