import { Button } from "@heroui/react";
import { FC } from "react";
import { CSVLink } from "react-csv";

interface ExportCSVProps {
  data: any;
  headers: any;
  filename?: string;
  label?: string;
  color?:
    | "primary"
    | "secondary"
    | "success"
    | "warning"
    | "danger"
    | "default";
  size?: "sm" | "md" | "lg";
}

const ExportCSVButton: FC<ExportCSVProps> = ({
  data,
  headers,
  filename,
  label = "Export CSV",
  color = "primary",
  size = "md",
}) => {
  return (
    <CSVLink data={data} headers={headers} filename={`${filename}.csv`}>
      <Button color={color} size={size}>
        {label}
      </Button>
    </CSVLink>
  );
};

export default ExportCSVButton;
