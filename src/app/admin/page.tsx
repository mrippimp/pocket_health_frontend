import { FC } from "react";
import NavBar from "@/app/components/layouts/NavBar";

const AdminPage: FC = () => {
  return (
    <div className="flex h-screen">
      <NavBar menu={false} />
      <div className="w-2/12 pt-2 shadow-md bg-slate-100">Side Bar</div>
      <div className="w-10/12">Content</div>
    </div>
  );
};

export default AdminPage;
