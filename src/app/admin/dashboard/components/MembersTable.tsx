import ExportCSVButton from "@/components/ui/buttons/ExportCSVButton";
import {
  Table,
  TableHeader,
  TableColumn,
  TableBody,
  TableRow,
  TableCell,
  Pagination,
  getKeyValue,
} from "@heroui/react";
import { FC, useMemo, useState } from "react";

interface MembersTableProps {
  members: any[] | undefined;
}

const MembersTable: FC<MembersTableProps> = ({ members }) => {
  const [page, setPage] = useState(1);
  const rowsPerPage = 100;

  const pages = Math.ceil((members?.length ?? 0) / rowsPerPage);

  const items = useMemo(() => {
    const start = (page - 1) * rowsPerPage;
    const end = start + rowsPerPage;

    return (members ?? []).slice(start, end);
  }, [page, members]);

  const topContent = useMemo(() => {
    return (
      <div className="flex flex-col gap-4">
        <div className="flex justify-between items-center">
          <span className="text-default-400 text-small">
            Total of {members?.length ?? 0}{" "}
            {members?.length === 1 ? "member" : "members"}
          </span>
          <span className="text-default-400 text-small">
            <ExportCSVButton
              datas={members}
              headers={[
                { label: "Last Name", key: "lastName" },
                { label: "First Name", key: "firstName" },
                { label: "Middle Name", key: "middleName" },
              ]}
              filename={`Members as of ${new Date()
                .toISOString()
                .slice(0, 10)}`}
              color="primary"
              size="sm"
            />
          </span>
        </div>
      </div>
    );
  }, [members]);

  return (
    <Table
      aria-label="Table with pagination"
      topContent={topContent}
      topContentPlacement="outside"
      bottomContent={
        <div className="flex w-full justify-center">
          <Pagination
            isCompact
            showControls
            showShadow
            color="secondary"
            page={page}
            total={pages}
            onChange={(page) => setPage(page)}
          />
        </div>
      }
      classNames={{
        wrapper: "min-h-[222px]",
      }}
    >
      <TableHeader>
        <TableColumn key="fullName">Policy Holder Name</TableColumn>
        <TableColumn key="employer">Employer</TableColumn>
        <TableColumn key="email">Email Address</TableColumn>
      </TableHeader>
      <TableBody emptyContent={"No rows to display."} items={items}>
        {(item) => (
          <TableRow key={item._id}>
            {(columnKey) => (
              <TableCell>
                {(() => {
                  switch (columnKey) {
                    case "fullName":
                      return `${item.firstName ?? ""} ${
                        item.lastName ?? ""
                      }`.trim();
                    case "employer":
                      return item.employer?.name ?? "";
                    default:
                      return getKeyValue(item, columnKey);
                  }
                })()}
              </TableCell>
            )}
          </TableRow>
        )}
      </TableBody>
    </Table>
  );
};

export default MembersTable;
