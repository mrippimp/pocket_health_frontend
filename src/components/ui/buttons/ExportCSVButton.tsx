import { Button } from "@heroui/react";
import { FC } from "react";
import { CSVLink } from "react-csv";
import dayjs from "dayjs";

interface ExportCSVProps {
  datas: any;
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
  datas,
  headers,
  filename,
  label = "Export CSV",
  color = "primary",
  size = "md",
}) => {
  const membersFormatted = datas.map((data: any) => ({
    ...data,
    dateOfBirth: dayjs(data.dateOfBirth).format("YYYY-MM-DD"),
  }));

  return (
    <CSVLink
      data={membersFormatted}
      headers={headers}
      filename={`${filename}.csv`}
    >
      <Button color={color} size={size}>
        {label}
      </Button>
    </CSVLink>
  );
};

export default ExportCSVButton;
