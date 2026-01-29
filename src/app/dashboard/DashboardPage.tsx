"use client";

import { FC, useEffect, useState } from "react";

import { Button, Card, Image, useDisclosure } from "@heroui/react";
import DisclaimerModal from "./components/DisclaimerModal";
import UserRoute from "../HOC/UserRoute";
import EDFModal from "@/components/ui/modals/EDFModal";
import UpdateModal from "./components/UpdateModal";
import { useUser } from "@clerk/nextjs";
import Loading from "@/components/loadings/Loading";
import Link from "next/link";
import NotifModal from "./components/NotifModal";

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
  _id: string;
  firstName: string;
  middleName?: string;
  lastName: string;
  policy: Policy;
}

interface Policy {
  number?: string | null;
}

const DashboardPage: FC<DashboardPageProps> = ({ currentUser }) => {
  const { user, isLoaded } = useUser();
  const [modalProps, setModalProps] = useState({ label: "", href: "" });
  const disclaimerModalDisclosure = useDisclosure();
  const EDFModalDisclosure = useDisclosure();
  const ProfileModalDisclosure = useDisclosure();
  const NotifModalDisclosure = useDisclosure();

  const orgName = user?.organizationMemberships[0]?.organization?.name;

  const { firstName, middleName, lastName } = currentUser.user;

  useEffect(() => {
    openNotifModalHandler();
  }, []);

  const openDisclaimerModalHandler = (label: string, href: string) => {
    setModalProps({ label, href });
    disclaimerModalDisclosure.onOpen();
  };

  const openEDFModalHandler = () => {
    EDFModalDisclosure.onOpen();
  };

  const openProfileModalHandler = () => {
    ProfileModalDisclosure.onOpen();
  };

  const openNotifModalHandler = () => {
    NotifModalDisclosure.onOpen();
  };

  if (!isLoaded) {
    return <Loading />;
  }

  return (
    <>
      <DisclaimerModal
        isOpen={disclaimerModalDisclosure.isOpen}
        onOpenChange={disclaimerModalDisclosure.onOpenChange}
        label={modalProps.label}
        href={modalProps.href}
      />
      <EDFModal
        isOpen={EDFModalDisclosure.isOpen}
        onOpenChange={EDFModalDisclosure.onOpenChange}
        currentUser={currentUser}
      />
      <UpdateModal
        isOpen={ProfileModalDisclosure.isOpen}
        onOpenChange={ProfileModalDisclosure.onOpenChange}
        userId={currentUser.user._id}
        size="4xl"
      />
      <NotifModal
        isOpen={NotifModalDisclosure.isOpen}
        onOpenChange={NotifModalDisclosure.onOpenChange}
      />
      <div className="flex flex-col items-center w-4/5 h-screen mx-auto mt-16 gap-36">
        {/* Dashboard Header */}
        <div className="flex flex-col items-center w-full gap-8 sm:flex-row sm:justify-between">
          {/* Left Side */}
          <div className="flex flex-col items-start">
            <div className="flex flex-col items-center gap-8 sm:items-start">
              <span className="text-4xl font-bold text-blue-700">
                Dashboard
              </span>
              <span className="font-mono text-md">
                Hello!{" "}
                {`${firstName} ${middleName ? middleName : ""} ${lastName}`}
              </span>
              {orgName && (
                <span className="font-mono text-md">
                  <Button
                    color="primary"
                    className="mb-5 ml-auto"
                    onPress={() => {}}
                    size="sm"
                  >
                    <Link href="/admin/dashboard">Go to Admin Dashboard</Link>
                  </Button>
                </span>
              )}
            </div>
          </div>
          {/* Right Side */}
          {/* <div className="flex flex-col items-end">
            <div className="flex gap-2">
              <span className="font-medium">Policy No. : </span>
              <span className="font-sans font-bold">
                {policy?.number && ""}
              </span>
            </div>
          </div> */}
        </div>

        {/* Dashboard Icons */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-4">
          {/* HiDoc */}
          <div className="flex flex-col items-center justify-center gap-4">
            <span className="font-medium">Call My Doctor</span>
            <Card className="w-full h-full p-3 cursor-pointer" radius="lg">
              <div className="relative flex items-center justify-center">
                <Image
                  alt="novahealth"
                  src="/logo/hi_doc.png"
                  radius="none"
                  className="object-contain h-32 lg:h-32"
                  onClick={() =>
                    openDisclaimerModalHandler(
                      "Novahealth",
                      "https://hidoc.ph/app/",
                    )
                  }
                />
              </div>
            </Card>
            <div className="flex items-center justify-center gap-2">
              <Image
                alt="google play"
                src="/logo/google_play.png"
                width={300}
                className="cursor-pointer"
                onClick={() =>
                  window.open(
                    "https://play.google.com/store/apps/details?id=com.houseofsupra.hidoc",
                    "_blank",
                  )
                }
              />
              <Image
                alt="app store"
                src="/logo/app_store.png"
                width={300}
                className="cursor-pointer"
                onClick={() =>
                  window.open(
                    "https://apps.apple.com/ph/app/hidoc-by-house-of-supra/id6752990884",
                    "_blank",
                  )
                }
              />
            </div>
          </div>

          {/* InLife */}
          <div className="flex flex-col items-center justify-center gap-4">
            <span className="font-medium">My Health Insurance</span>
            <Card
              className="flex items-center justify-center w-full h-56 p-3 cursor-pointer"
              radius="lg"
            >
              <div className="relative flex items-center justify-center">
                <Image
                  alt="inlife"
                  src="/logo/inlife_logo.png"
                  radius="none"
                  className="object-contain h-24 lg:h-32"
                  onClick={() =>
                    openDisclaimerModalHandler(
                      "Inlife",
                      "https://www.insularlife.com.ph/",
                    )
                  }
                />
              </div>
            </Card>
          </div>

          {/* EDF */}
          <div className="flex flex-col items-center justify-center gap-4">
            <span className="font-medium">My Electronic Data Form</span>
            <Card
              className="flex items-center justify-center w-full h-56 p-3 cursor-pointer"
              radius="lg"
            >
              <div className="relative flex items-center justify-center">
                <Image
                  alt="inlife edf"
                  src="/logo/edf_logo.png"
                  radius="none"
                  className="object-contain h-24 lg:h-32"
                  onClick={() => openEDFModalHandler()}
                />
              </div>
            </Card>
          </div>

          {/* My Profile */}
          <div className="flex flex-col items-center justify-center gap-4">
            <span className="font-medium">My Profile</span>
            <Card
              className="flex items-center justify-center w-full h-56 p-3 cursor-pointer"
              radius="lg"
            >
              <div className="relative flex items-center justify-center">
                <Image
                  alt="inlife edf"
                  src="/logo/profile_icon.jpg"
                  radius="none"
                  className="object-contain h-24 lg:h-32"
                  onClick={() => openProfileModalHandler()}
                />
              </div>
            </Card>
          </div>

          {/* iCare */}
          <div className="flex flex-col items-center justify-center gap-4">
            <span className="font-medium">Accredited Hospitals</span>
            <Card
              className="flex items-center justify-center w-full h-56 p-3 cursor-pointer"
              radius="lg"
            >
              <div className="relative flex items-center justify-center">
                <Image
                  alt="icare logo"
                  src="/logo/icare_logo.png"
                  radius="none"
                  className="object-contain h-24 lg:h-32"
                  onClick={() =>
                    window.open(
                      "https://icare.com.ph/accredited-hospitals-and-clinics/",
                      "_blank",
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
