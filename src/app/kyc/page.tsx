import { FC } from "react";

import KYCCard from "./components/KYCCard";
import KYCRoute from "@/app/HOC/KYCRoute";

interface KYCProps {
  email: string;
  firstName: string;
  lastName: string;
}

const KYC: FC<KYCProps> = ({ email, firstName, lastName }) => {
  return (
    <div className="flex justify-center py-16">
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
    <KYCRoute>
      <KYC email={email} firstName={firstName} lastName={lastName} />
    </KYCRoute>
  );
};

export default ProtectedKYCPage;
