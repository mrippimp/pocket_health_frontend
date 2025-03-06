import { FC } from "react";
import NavBar from "@/app/components/layouts/NavBar";
import AdminRoute from "@/app/HOC/AdminRoute";

const AdminPage: FC = () => {
  return (
    <div className="flex h-screen">
      <NavBar menu={false} />
      <div className="w-2/12 pt-2 shadow-md bg-slate-100">Side Bar</div>
      <div className="w-10/12">Content</div>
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
