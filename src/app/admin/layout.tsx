"use client";

import { FC, ReactNode } from "react";
import NavBar from "@/components/layouts/NavBar";
import AdminRoute from "@/app/HOC/AdminRoute";
import Sidebar from "./components/Sidebar";
import { useUser } from "@clerk/nextjs";
import Loading from "@/components/loadings/Loading";

interface AdminLayoutProps {
  children: ReactNode;
}

const AdminLayout: FC<AdminLayoutProps> = ({ children }) => {
  const { user, isLoaded } = useUser();

  const adminOrg = user?.organizationMemberships[0]?.organization?.name;

  return (
    <>
      {!isLoaded ? (
        <Loading />
      ) : (
        <div className="flex flex-col h-screen">
          <NavBar menu={false} />
          <div className="flex flex-1">
            <Sidebar />
            {adminOrg}
            <div className="flex-1 p-6">{children}</div>
          </div>
        </div>
      )}
    </>
  );
};

const ProtectedAdminLayout: FC<AdminLayoutProps> = ({ children }) => {
  return (
    <AdminRoute>
      <AdminLayout>{children}</AdminLayout>
    </AdminRoute>
  );
};

export default ProtectedAdminLayout;
