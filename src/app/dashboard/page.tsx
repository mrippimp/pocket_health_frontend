"use client";

import { FC, useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { redirect } from "next/navigation";
import KYC from "@/app/kyc/page";

import axiosInstance from "@/config/axiosConfig";
import Loading from "@/app/components/loadings/Loading";
import { Card, Image, useDisclosure } from "@heroui/react";
import DisclaimerModal from "./components/DisclaimerModal";

interface DashboardProps {
  user?: User;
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

const DashboardPage: FC<DashboardProps> = ({ user }) => {
  useEffect(() => {
    if (!user) {
      redirect("/");
    }
  }, [user]);

  const [modalProps, setModalProps] = useState({ label: "", href: "" });
  const email = user?.emailAddresses[0]?.emailAddress || "";
  const userType = user?.emailAddresses[0]?.verification.strategy;
  const firstName = user?.firstName || "";
  const lastName = user?.lastName || "";
  const { isOpen, onOpen, onOpenChange } = useDisclosure();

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

  const openModalHandler = (label: string, href: string) => {
    setModalProps({ label, href });
    onOpen();
  };

  return (
    <>
      {!currentUser?.exists ? (
        <KYC email={email} firstName={firstName} lastName={lastName} />
      ) : (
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
      )}
    </>
  );
};

export default DashboardPage;
