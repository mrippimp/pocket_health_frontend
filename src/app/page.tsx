"use client";

import { FC } from "react";
import { useQuery } from "@tanstack/react-query";
import { SignedIn, SignedOut, useAuth, useUser } from "@clerk/nextjs";
import { redirect } from "next/navigation";
import axiosInstance from "@/config/axiosConfig";

import DashboardPage from "./dashboard/DashboardPage";
import LandingPage from "./landing-page/page";
import NavBar from "../components/layouts/NavBar";
import Loading from "../components/loadings/Loading";
import KYCPage from "./kyc/KYCPage";

const HomePage: FC = () => {
  const { user, isLoaded } = useUser();
  const { getToken } = useAuth();

  const orgName = user?.organizationMemberships[0]?.organization?.name;
  const userType = user?.emailAddresses[0]?.verification?.strategy;
  const email = user?.emailAddresses[0]?.emailAddress || "";
  const firstName = user?.firstName || "";
  const lastName = user?.lastName || "";

  const { data: currentUser, isLoading } = useQuery({
    queryKey: ["currentUser", email],
    queryFn: async () => {
      const token = await getToken();

      const res = await axiosInstance.post(
        "/user/isKYCVerified",
        { email },
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        },
      );

      return res.data;
    },
    retry: false,
  });

  if (isLoading) {
    return <Loading />;
  }

  if (userType === "admin") {
    if (!orgName || orgName === "Pocketlabs" || orgName === "Haraya") {
      redirect("/admin/dashboard");
    } else if (orgName === "Inlife") {
      redirect("/admin/user");
    }
  }

  return (
    <>
      {!isLoaded ? (
        <Loading />
      ) : (
        <>
          <SignedIn>
            <NavBar menu={false} />
            {currentUser?.exists ? (
              <DashboardPage currentUser={currentUser} />
            ) : (
              <KYCPage
                email={email}
                firstName={firstName}
                lastName={lastName}
              />
            )}
          </SignedIn>
          <SignedOut>
            <NavBar menu={true} />
            <LandingPage />
          </SignedOut>
        </>
      )}
    </>
  );
};

export default HomePage;
