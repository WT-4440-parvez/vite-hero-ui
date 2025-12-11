import type {Selection, SortDescriptor} from "@heroui/react";
import React from "react";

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
  Tooltip,
} from "@heroui/react";

import { SearchIcon, ChevronDownIcon, PlusIcon, EditIcon, DeleteIcon, EyeIcon } from "../icons";

export interface IColumn {
  name: string;
  uid: string;
  sortable?: boolean;
}

export interface HeroTableProps<T> {
  columns: IColumn[];
  items: T[];

  /** Optional custom cell renderer */
  renderCell?: (item: T, columnKey: string) => React.ReactNode;

  /** Optional status filter (array of strings) */
  statusFilterOptions?: string[];

  showActions?: boolean;

  /** Optional "Add New" button */
  onAdd?: () => void;
}

export default function HeroTable<T>({
  columns,
  items,
  renderCell,
  statusFilterOptions = [],
  onAdd,
  showActions = false,
}: HeroTableProps<T>) {

  const INITIAL_VISIBLE_COLUMNS = columns.slice(0, 4).map(c => c.uid);

  const [filterValue, setFilterValue] = React.useState("");
  const [selectedKeys, setSelectedKeys] = React.useState<Selection>(new Set([]));
  const [visibleColumns, setVisibleColumns] = React.useState<Selection>(
    new Set(INITIAL_VISIBLE_COLUMNS),
  );

  const [statusFilter, setStatusFilter] = React.useState<Selection>("all");
  const [rowsPerPage, setRowsPerPage] = React.useState(5);
  const [sortDescriptor, setSortDescriptor] = React.useState<SortDescriptor>({
    column: columns[0]?.uid || "",
    direction: "ascending",
  });

  const [page, setPage] = React.useState(1);

  const hasSearchFilter = Boolean(filterValue);

  const headerColumns = React.useMemo(() => {
    if (visibleColumns === "all") return columns;
    return columns.filter((col) => Array.from(visibleColumns).includes(col.uid));
  }, [visibleColumns, columns]);

  // ---------------------------
  // FILTERING
  // ---------------------------
  const filteredItems = React.useMemo(() => {
    let data = [...items];

    if (hasSearchFilter) {
      data = data.filter((item) => {
        const str = JSON.stringify(item).toLowerCase();
        return str.includes(filterValue.toLowerCase());
      });
    }

    if (
      statusFilter !== "all" &&
      Array.from(statusFilter).length !== statusFilterOptions.length
    ) {
      data = data.filter((item) =>
        Array.from(statusFilter).includes(
          (item as any).status?.toString().toLowerCase()
        ),
      );
    }

    return data;
  }, [items, filterValue, statusFilter, statusFilterOptions]);

  const pages = Math.ceil(filteredItems.length / rowsPerPage) || 1;

  // ---------------------------
  // PAGINATION
  // ---------------------------
  const paginatedItems = React.useMemo(() => {
    const start = (page - 1) * rowsPerPage;
    const end = start + rowsPerPage;
    return filteredItems.slice(start, end);
  }, [page, filteredItems, rowsPerPage]);

  // ---------------------------
  // SORTING
  // ---------------------------
  const sortedItems = React.useMemo(() => {
    return [...paginatedItems].sort((a: any, b: any) => {
      const first = a[sortDescriptor.column];
      const second = b[sortDescriptor.column];
      const cmp = first < second ? -1 : first > second ? 1 : 0;

      return sortDescriptor.direction === "descending" ? -cmp : cmp;
    });
  }, [sortDescriptor, paginatedItems]);

  // ---------------------------
  // DEFAULT CELL RENDERER
  // ---------------------------
  const defaultRenderCell = React.useCallback(
    (item: T, columnKey: string) => {
      const value = (item as any)[columnKey];
      return value?.toString?.() ?? "";
    },
    []
  );

  const onSearchChange = React.useCallback((value?: string) => {
    if (value) {
      setFilterValue(value);
      setPage(1);
    } else {
      setFilterValue("");
    }
  }, []);

  const topContent = React.useMemo(() => {
    return (
      <div className="flex flex-col gap-4">
        <div className="flex justify-between gap-3 items-end">
          <Input
            isClearable
            className="w-full sm:max-w-[44%]"
            placeholder="Search..."
            startContent={<SearchIcon />}
            value={filterValue}
            onClear={() => {
              setFilterValue("");
              setPage(1);
            }}
            onValueChange={onSearchChange}
          />

          <div className="flex gap-3">
            {statusFilterOptions.length > 0 && (
              <Dropdown>
                <DropdownTrigger className="hidden sm:flex">
                  <Button
                    endContent={<ChevronDownIcon className="text-small" />}
                    variant="flat"
                  >
                    Filter
                  </Button>
                </DropdownTrigger>
                <DropdownMenu
                  disallowEmptySelection
                  closeOnSelect={false}
                  selectedKeys={statusFilter}
                  selectionMode="multiple"
                  onSelectionChange={setStatusFilter}
                >
                  {statusFilterOptions.map((s) => (
                    <DropdownItem key={s}>{s}</DropdownItem>
                  ))}
                </DropdownMenu>
              </Dropdown>
            )}

            <Dropdown>
              <DropdownTrigger className="hidden sm:flex">
                <Button endContent={<ChevronDownIcon className="text-small" />} variant="flat">
                  Columns
                </Button>
              </DropdownTrigger>
              <DropdownMenu
                disallowEmptySelection
                closeOnSelect={false}
                selectedKeys={visibleColumns}
                selectionMode="multiple"
                onSelectionChange={setVisibleColumns}
              >
                {columns.map((col) => (
                  <DropdownItem key={col.uid}>{col.name}</DropdownItem>
                ))}
              </DropdownMenu>
            </Dropdown>

            {onAdd && (
              <Button color="primary" endContent={<PlusIcon />} onPress={onAdd}>
                Add New
              </Button>
            )}
          </div>
        </div>

        <div className="flex justify-between items-center">
          <span className="text-default-400 text-small">
            Total {items.length} records
          </span>
          <label className="flex items-center text-default-400 text-small">
            Rows per page:
            <select
              className="bg-transparent outline-none ml-2"
              onChange={(e) => {
                setRowsPerPage(Number(e.target.value));
                setPage(1);
              }}
            >
              <option value="5">5</option>
              <option value="10">10</option>
              <option value="15">15</option>
            </select>
          </label>
        </div>
      </div>
    );
  }, [
    filterValue,
    columns,
    statusFilterOptions,
    visibleColumns,
    items.length,
    onAdd,
  ]);

  const bottomContent = React.useMemo(() => {
    return (
      <div className="py-2 px-2 flex justify-between items-center">
        <span className="w-[30%] text-small text-default-400">
          {selectedKeys === "all"
            ? "All items selected"
            : `${selectedKeys.size} of ${filteredItems.length} selected`}
        </span>

        <Pagination
          isCompact
          showControls
          showShadow
          color="primary"
          page={page}
          total={pages}
          onChange={setPage}
        />

        <div className="hidden sm:flex w-[30%] justify-end gap-2">
          <Button
            isDisabled={pages === 1}
            size="sm"
            variant="flat"
            onPress={() => page > 1 && setPage(page - 1)}
          >
            Previous
          </Button>
          <Button
            isDisabled={pages === 1}
            size="sm"
            variant="flat"
            onPress={() => page < pages && setPage(page + 1)}
          >
            Next
          </Button>
        </div>
      </div>
    );
  }, [selectedKeys, filteredItems.length, page, pages]);

  return (
    <Table
      isHeaderSticky
      aria-label="Dynamic reusable table"
      bottomContent={bottomContent}
      bottomContentPlacement="outside"
      selectedKeys={selectedKeys}
      selectionMode="multiple"
      sortDescriptor={sortDescriptor}
      topContent={topContent}
      topContentPlacement="outside"
      onSelectionChange={setSelectedKeys}
      onSortChange={setSortDescriptor}
    >
      <TableHeader columns={headerColumns}>
        {(column) => (
          <TableColumn
            key={column.uid}
            align={column.uid === "actions" ? "center" : "start"}
            allowsSorting={column.sortable}
          >
            {column.name}
          </TableColumn>
        )}
      </TableHeader>

      <TableBody emptyContent="No data found" items={sortedItems}>
        {(item) => (
          <TableRow key={(item as any).id}>
            {(columnKey) => (
              <TableCell>
                {(() => {
                  // User override takes priority
                  if (renderCell) return renderCell(item, columnKey as string);

                  // Show action buttons if enabled
                  if (showActions && columnKey === "actions") {
                    return (
                      <div className="relative flex items-center gap-2">
                        <Tooltip content="Details">
                          <span className="text-lg text-default-400 cursor-pointer active:opacity-50">
                            <EyeIcon />
                          </span>
                        </Tooltip>
                        <Tooltip content="Edit user">
                          <span className="text-lg text-default-400 cursor-pointer active:opacity-50">
                            <EditIcon />
                          </span>
                        </Tooltip>
                        <Tooltip color="danger" content="Delete user">
                          <span className="text-lg text-danger cursor-pointer active:opacity-50">
                            <DeleteIcon />
                          </span>
                        </Tooltip>
                      </div>
                    );
                  }
                  // Fallback default
                  return defaultRenderCell(item, columnKey as string);
                })()}
              </TableCell>
            )}
          </TableRow>
        )}
      </TableBody>
    </Table>
  );
}
