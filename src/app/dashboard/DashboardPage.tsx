"use client";

import { FC, useState } from "react";

import { Card, Image, useDisclosure } from "@heroui/react";
import DisclaimerModal from "./components/DisclaimerModal";
import UserRoute from "../HOC/UserRoute";

// NESTED INTERFACE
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

interface DashboardPageProps {
  currentUser: CurrentUser;
}

interface CurrentUser {
  user: User;
}

interface User {
  firstName: string;
  middleName?: string;
  lastName: string;
  policy: Policy;
}

interface Policy {
  number: string;
}

const DashboardPage: FC<DashboardPageProps> = ({ currentUser }) => {
  const [modalProps, setModalProps] = useState({ label: "", href: "" });
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  console.log("currentUser:", currentUser);

  const { firstName, middleName, lastName, policy } = currentUser.user;

  const openModalHandler = (label: string, href: string) => {
    setModalProps({ label, href });
    onOpen();
  };

  return (
    <>
      <DisclaimerModal
        isOpen={isOpen}
        onOpenChange={onOpenChange}
        label={modalProps.label}
        href={modalProps.href}
      />
      <div className="flex flex-col items-center gap-36 w-4/5 h-screen mx-auto mt-16">
        {/* Dashboard Header */}
        <div className="flex flex-col gap-8 sm:flex-row items-center sm:justify-between w-full">
          {/* Left Side */}
          <div className="flex flex-col items-start">
            <div className="flex flex-col items-center sm:items-start gap-8">
              <span className="text-4xl font-bold text-blue-700">
                Dashboard
              </span>
              <span className="text-md font-mono">
                Hello!{" "}
                {`${firstName} ${middleName ? middleName : null} ${lastName}`}
              </span>
            </div>
          </div>
          {/* Right Side */}
          <div className="flex flex-col items-end">
            <div className="flex gap-2">
              <span className="font-medium">Policy No. : </span>
              <span className="font-bold font-sans">{policy.number}</span>
            </div>
          </div>
        </div>
        {/* Dashboard Icons */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-10">
          {/* HiDoc */}
          <div className="flex flex-col justify-center items-center gap-4">
            <span className="font-medium">Call My Doctor</span>
            <Card className="w-full h-full p-3" radius="lg">
              <div className="relative flex justify-center items-center">
                <Image
                  alt="novahealth"
                  src="/logo/hi_doc.png"
                  radius="none"
                  className="object-contain h-32 lg:h-32"
                  onClick={() =>
                    openModalHandler("Novahealth", "https://hidoc.ph/app/")
                  }
                />
              </div>
            </Card>
          </div>

          {/* InLife */}
          <div className="flex flex-col justify-center items-center gap-4">
            <span className="font-medium">My Health Insurance</span>
            <Card className="w-full h-full p-3" radius="lg">
              <div className="relative flex justify-center items-center">
                <Image
                  alt="inlife"
                  src="/logo/inlife_logo.png"
                  radius="none"
                  className="object-contain h-24 lg:h-32"
                  onClick={() =>
                    openModalHandler(
                      "Inlife",
                      "https://www.insularlife.com.ph/"
                    )
                  }
                />
              </div>
            </Card>
          </div>

          {/* EDF */}
          <div className="flex flex-col justify-center items-center gap-4">
            <span className="font-medium">My Electronic Data Form</span>
            <Card className="w-full h-full p-3" radius="lg">
              <div className="relative flex justify-center items-center">
                <Image
                  alt="inlife edf"
                  src="/logo/edf_logo.png"
                  radius="none"
                  className="object-contain h-24 lg:h-32"
                  onClick={() =>
                    openModalHandler(
                      "Inlife",
                      "https://www.insularlife.com.ph/"
                    )
                  }
                />
              </div>
            </Card>
          </div>
        </div>
      </div>
    </>
  );
};

const ProtectedDashboardPage: FC<DashboardPageProps> = ({ currentUser }) => {
  return (
    <UserRoute>
      <DashboardPage currentUser={currentUser} />
    </UserRoute>
  );
};

export default ProtectedDashboardPage;
