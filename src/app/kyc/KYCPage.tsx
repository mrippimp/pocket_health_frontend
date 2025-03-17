"use client";

import { FC } from "react";

import KYCCard from "./components/KYCCard";
import UserRoute from "../HOC/UserRoute";

interface KYCProps {
  email: string;
  firstName: string;
  lastName: string;
}

const KYC: FC<KYCProps> = ({ email, firstName, lastName }) => {
  return (
    <div className="flex justify-center py-16 px-2">
      <KYCCard email={email} firstName={firstName} lastName={lastName} />
    </div>
  );
};

interface ProtectedKYCProps {
  email: string;
  firstName: string;
  lastName: string;
}

const ProtectedKYCPage: FC<ProtectedKYCProps> = ({
  email,
  firstName,
  lastName,
}) => {
  return (
    <UserRoute>
      <KYC email={email} firstName={firstName} lastName={lastName} />
    </UserRoute>
  );
};

export default ProtectedKYCPage;
