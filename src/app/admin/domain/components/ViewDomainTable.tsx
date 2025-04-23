import { FC } from "react";
import {
  Table,
  TableHeader,
  TableColumn,
  TableBody,
  TableRow,
  TableCell,
} from "@heroui/react";

interface ViewDomainTableProps {
  domains: DomainPageProps[] | undefined;
}

interface DomainPageProps {
  _id: string;
  name: string;
}

const ViewDomainTable: FC<ViewDomainTableProps> = ({ domains }) => {
  return (
    <Table aria-label="Domain Table">
      <TableHeader>
        <TableColumn className="w-3/4">Domain Name</TableColumn>
        <TableColumn className="w-1/4">Action</TableColumn>
      </TableHeader>
      {domains?.length === 0 ? (
        <TableBody emptyContent={"No rows to display."}>{[]}</TableBody>
      ) : (
        <TableBody items={domains}>
          {(item: DomainPageProps) => (
            <TableRow key={item._id}>
              <TableCell>{item.name}</TableCell>
              <TableCell>Action Button</TableCell>
            </TableRow>
          )}
        </TableBody>
      )}
    </Table>
  );
};

export default ViewDomainTable;
