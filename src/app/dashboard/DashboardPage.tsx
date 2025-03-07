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
        <div className="flex items-center justify-between h-screen mx-96">
          <Card className="p-10 bg-lime-600" radius="lg">
            <Image
              alt="novahealth"
              src="/logo/novahealth_logo.png"
              radius="none"
              onClick={() =>
                openModalHandler("Novahealth", "https://novahealth.ph/")
              }
            />
          </Card>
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
