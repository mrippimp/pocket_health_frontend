import { FC, Key, useCallback, useMemo, useState } from "react";
import {
  Table,
  TableHeader,
  TableColumn,
  TableBody,
  TableRow,
  TableCell,
  Input,
  Button,
  DropdownTrigger,
  Dropdown,
  DropdownMenu,
  DropdownItem,
  Pagination,
  SortDescriptor,
} from "@heroui/react";
import SearchIcon from "@/components/icons/SearchIcon";
import VerticalDotsIcon from "@/components/icons/VerticalDotsIcon";
import ExportCSVButton from "../buttons/ExportCSVButton";

interface DefaultTableProps {
  datas: any | undefined;
  totalLabel: string;
  searchLabel: string;
  searchField?: string;
  headerColumns: any;
  cellRenderer?: (data: any, columnKey: Key) => void;
  onViewHandler: (id: string) => void;
  onEditHandler: (id: string) => void;
  onDeleteHandler: (id: string) => void;
  onViewEDFHandler?: (id: string) => void;
  showEdit?: boolean;
  showDelete?: boolean;
  showExportCSV?: boolean;
}

const DefaultTable: FC<DefaultTableProps> = ({
  datas,
  totalLabel,
  searchLabel,
  searchField,
  headerColumns,
  cellRenderer,
  onViewHandler,
  onEditHandler,
  onDeleteHandler,
  onViewEDFHandler,
  showEdit,
  showDelete,
  showExportCSV,
}) => {
  const [filterValue, setFilterValue] = useState("");
  const [sortDescriptor, setSortDescriptor] = useState<SortDescriptor>({
    column: "_id",
    direction: "ascending",
  });
  const [page, setPage] = useState(1);
  const [rowsPerPage] = useState(10);

  const hasSearchFilter = Boolean(filterValue);

  const filteredItems = useMemo(() => {
    let filteredDatas = [...datas];

    if (hasSearchFilter) {
      filteredDatas = filteredDatas.filter((data) => {
        const fieldToSearch = searchField || "name";
        const search = filterValue.toLowerCase();

        // If searching by employer, also search by full name
        if (fieldToSearch === "employer") {
          // Check employer name
          const employerName =
            data.employer &&
            typeof data.employer === "object" &&
            "name" in data.employer
              ? data.employer.name.toLowerCase()
              : "";
          // Check full name
          const fullName = `${data.firstName || ""} ${data.lastName || ""}`
            .trim()
            .toLowerCase();

          return employerName.includes(search) || fullName.includes(search);
        }

        // Special handling for firstName + lastName search
        if (fieldToSearch === "fullName") {
          const fullName = `${data.firstName || ""} ${
            data.lastName || ""
          }`.trim();
          return fullName.toLowerCase().includes(filterValue.toLowerCase());
        }

        const fieldValue = data[fieldToSearch];

        // return data.name.toLowerCase().includes(filterValue.toLowerCase());

        // Handle when the field to search is an object
        // old way of handling object search
        // if (
        //   fieldValue &&
        //   typeof fieldValue === "object" &&
        //   "name" in fieldValue
        // ) {
        //   return fieldValue.name
        //     .toLowerCase()
        //     .includes(filterValue.toLowerCase());
        // }

        // Handle when the field to search is an object
        if (fieldValue && typeof fieldValue === "object") {
          // Check for common nested properties
          if ("name" in fieldValue) {
            return fieldValue.name
              .toLowerCase()
              .includes(filterValue.toLowerCase());
          }
          if ("title" in fieldValue) {
            return fieldValue.title
              .toLowerCase()
              .includes(filterValue.toLowerCase());
          }
          if ("label" in fieldValue) {
            return fieldValue.label
              .toLowerCase()
              .includes(filterValue.toLowerCase());
          }
        }

        // Handle regular string fields
        return (
          fieldValue &&
          String(fieldValue).toLowerCase().includes(filterValue.toLowerCase())
        );
      });
    }

    return filteredDatas;
  }, [filterValue, hasSearchFilter, datas, searchField]);

  const items = useMemo(() => {
    const start = (page - 1) * rowsPerPage;
    const end = start + rowsPerPage;

    return filteredItems.slice(start, end);
  }, [page, filteredItems, rowsPerPage]);

  const sortedItems = useMemo(() => {
    return [...items].sort((a, b) => {
      const first = a[sortDescriptor.column] as number;
      const second = b[sortDescriptor.column] as number;
      const cmp = first < second ? -1 : first > second ? 1 : 0;

      return sortDescriptor.direction === "descending" ? -cmp : cmp;
    });
  }, [sortDescriptor, items]);

  const renderCell = useCallback(
    (data: any, columnKey: Key) => {
      if (cellRenderer) {
        const customRendered = cellRenderer(data, String(columnKey));
        if (customRendered !== undefined) {
          return customRendered;
        }
      }

      const cellValue = data[String(columnKey)];

      switch (columnKey) {
        case "actions":
          return (
            <div className="relative flex items-center justify-end gap-2">
              <Dropdown className="bg-background border-1 border-default-200">
                <DropdownTrigger>
                  <Button isIconOnly radius="full" size="sm" variant="light">
                    <VerticalDotsIcon className="w-4" />
                  </Button>
                </DropdownTrigger>
                <DropdownMenu>
                  {onViewEDFHandler ? (
                    <DropdownItem
                      key="edf"
                      onPress={() =>
                        onViewEDFHandler && onViewEDFHandler(data._id)
                      }
                    >
                      View EDF
                    </DropdownItem>
                  ) : null}
                  <DropdownItem
                    key="view"
                    onPress={() => onViewHandler(data._id)}
                  >
                    View
                  </DropdownItem>
                  {showEdit ? (
                    <DropdownItem
                      key="edit"
                      onPress={() => onEditHandler(data._id)}
                    >
                      Edit
                    </DropdownItem>
                  ) : null}
                  {showDelete ? (
                    <DropdownItem
                      key="delete"
                      onPress={() => onDeleteHandler(data._id)}
                    >
                      Delete
                    </DropdownItem>
                  ) : null}
                </DropdownMenu>
              </Dropdown>
            </div>
          );
        default:
          return cellValue;
      }
    },
    [
      onViewHandler,
      onEditHandler,
      onDeleteHandler,
      onViewEDFHandler,
      cellRenderer,
      showDelete,
      showEdit,
    ]
  );

  const onSearchChange = useCallback((value?: string) => {
    if (value) {
      setFilterValue(value);
      setPage(1);
    } else {
      setFilterValue("");
    }
  }, []);

  const topContent = useMemo(() => {
    return (
      <div className="flex flex-col gap-4">
        <div className="flex items-end justify-between gap-3">
          <Input
            isClearable
            classNames={{
              base: "w-full sm:max-w-[44%]",
              inputWrapper: "border-1",
            }}
            placeholder={searchLabel}
            size="sm"
            startContent={<SearchIcon className="w-4" />}
            value={filterValue}
            variant="bordered"
            onClear={() => setFilterValue("")}
            onValueChange={onSearchChange}
          />
        </div>
        <div className="flex items-center justify-between">
          <span className="text-default-400 text-small">
            Total {filteredItems.length} {totalLabel}
          </span>
          {showExportCSV && (
            <span className="text-default-400 text-small">
              <ExportCSVButton
                datas={filteredItems}
                headers={[
                  { label: "Last Name", key: "lastName" },
                  { label: "First Name", key: "firstName" },
                  { label: "Middle Name", key: "middleName" },
                  { label: "Employer", key: "employer.name" },
                  { label: "Email Address", key: "email" },
                  { label: "Date of Birth", key: "dateOfBirth" },
                  { label: "Contact Number", key: "contactNumber" },
                ]}
                filename={`Members as of ${new Date()
                  .toISOString()
                  .slice(0, 10)}`}
                color="primary"
                size="sm"
              />
            </span>
          )}
        </div>
      </div>
    );
  }, [
    searchLabel,
    filterValue,
    onSearchChange,
    filteredItems,
    totalLabel,
    showExportCSV,
  ]);

  const pages = Math.ceil(filteredItems.length / rowsPerPage) || 1;

  const bottomContent = useMemo(() => {
    return (
      <div className="flex items-center justify-center px-2 py-2">
        <Pagination
          showControls
          classNames={{
            cursor: "bg-foreground text-background",
          }}
          color="primary"
          // isDisabled={hasSearchFilter}
          page={page}
          total={pages}
          variant="light"
          onChange={setPage}
        />
      </div>
    );
  }, [page, pages]);

  return (
    <Table
      isStriped
      aria-label="Table with custom cells, pagination and sorting"
      bottomContent={bottomContent}
      bottomContentPlacement="outside"
      checkboxesProps={{
        classNames: {
          wrapper: "after:bg-foreground after:text-background text-background",
        },
      }}
      sortDescriptor={sortDescriptor}
      topContent={topContent}
      topContentPlacement="outside"
      onSortChange={setSortDescriptor}
    >
      <TableHeader columns={headerColumns}>
        {(column: any) => (
          <TableColumn
            key={column.id}
            align={column.id === "actions" ? "end" : "start"}
            allowsSorting={column.sortable}
          >
            {column.name}
          </TableColumn>
        )}
      </TableHeader>
      <TableBody emptyContent={"No rows to display."} items={sortedItems}>
        {(item) => (
          <TableRow key={item._id}>
            {(columnKey) => (
              <TableCell>{renderCell(item, columnKey)}</TableCell>
            )}
          </TableRow>
        )}
      </TableBody>
    </Table>
  );
};

export default DefaultTable;
