"use client";

import { FC, useState } from "react";

import { Card, Image, useDisclosure } from "@heroui/react";
import DisclaimerModal from "./components/DisclaimerModal";
import UserRoute from "../HOC/UserRoute";

// nested interfaces
// interface ProtectedDashboardProps {
//   user?: User;
// }

// interface User {
//   firstName: string;
//   lastName: string;
//   emailAddresses: Array<EmailAddress>;
// }

// interface EmailAddress {
//   emailAddress: string;
//   verification: Verification;
// }

// interface Verification {
//   strategy: string;
// }

const DashboardPage: FC = () => {
  const [modalProps, setModalProps] = useState({ label: "", href: "" });
  const { isOpen, onOpen, onOpenChange } = useDisclosure();

  const openModalHandler = (label: string, href: string) => {
    setModalProps({ label, href });
    onOpen();
  };

  return (
    <>
      <>
        <DisclaimerModal
          isOpen={isOpen}
          onOpenChange={onOpenChange}
          label={modalProps.label}
          href={modalProps.href}
        />
        <div className="flex flex-col lg:flex-row items-center justify-center h-screen gap-10">
          <div className="flex flex-col justify-center items-center gap-4">
            <span className="font-medium">My Health Insurance</span>
            <Card className="p-10" radius="lg">
              <Image
                alt="novahealth"
                src="/logo/inlife_logo.png"
                radius="none"
                onClick={() =>
                  openModalHandler("Inlife", "https://www.insularlife.com.ph/")
                }
              />
            </Card>
          </div>
          <div className="flex flex-col justify-center items-center gap-4">
            <span className="font-medium">Call My Doctor</span>
            <Card className="p-10 bg-lime-600" radius="lg">
              <Image
                alt="novahealth"
                src="/logo/novahealth_logo.png"
                radius="none"
                onClick={() =>
                  openModalHandler("Novahealth", "https://hidoc.ph/app/")
                }
              />
            </Card>
          </div>
        </div>
      </>
    </>
  );
};

const ProtectedDashboardPage: FC = () => {
  return (
    <UserRoute>
      <DashboardPage />
    </UserRoute>
  );
};

export default ProtectedDashboardPage;
