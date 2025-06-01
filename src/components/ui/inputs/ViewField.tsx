import { FC } from "react";

interface ViewFieldProps {
  label: string;
  value: string;
}

const ViewField: FC<ViewFieldProps> = ({ label, value }) => {
  return (
    <div className="flex flex-col mb-4">
      <div className="mb-1 text-sm font-semibold text-gray-700">{label}</div>
      <div className="text-sm text-gray-800">{value || "-"}</div>
    </div>
  );
};

export default ViewField;
