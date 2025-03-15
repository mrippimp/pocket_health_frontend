"use client";

import { useQuery } from "@tanstack/react-query";
import { SignedIn, SignedOut, useAuth, useUser } from "@clerk/nextjs";
import { redirect } from "next/navigation";

import DashboardPage from "./dashboard/DashboardPage";
import LandingPage from "./landing-page/page";
import NavBar from "../components/layouts/NavBar";
import Loading from "../components/loadings/Loading";
import KYCPage from "./kyc/KYCPage";
import axiosInstance from "@/config/axiosConfig";

const HomePage = () => {
  const { user, isLoaded } = useUser();
  const { getToken } = useAuth();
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
        }
      );

      return res.data;
    },
    retry: false,
  });

  if (isLoading) {
    return <Loading />;
  }

  if (userType === "admin") {
    redirect("/admin");
  }

  // const fetchToken = async () => {
  //   const token = await getToken();
  //   console.log("JWT Token:", token);

  //   console.log("userId:", userId);
  // };

  // if (isLoaded) {
  //   fetchToken();
  // }

  return (
    <>
      {!isLoaded ? (
        <Loading />
      ) : (
        <>
          <SignedIn>
            <NavBar menu={false} />
            {currentUser?.exists ? (
              <DashboardPage />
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
