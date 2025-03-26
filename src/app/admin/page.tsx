import { FC } from "react";
import NavBar from "@/components/layouts/NavBar";
import AdminRoute from "@/app/HOC/AdminRoute";
import Sidebar from "./components/Sidebar";

const AdminPage: FC = () => {
  return (
    <div className="flex flex-col h-screen">
      <NavBar menu={false} />
      <div className="flex flex-1">
        <Sidebar />
        <div className="flex-1 p-4">Content</div>
      </div>
    </div>
  );
};

const ProtectedAdminPage: FC = () => {
  return (
    <AdminRoute>
      <AdminPage />
    </AdminRoute>
  );
};

export default ProtectedAdminPage;
