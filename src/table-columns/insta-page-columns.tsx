// src/table-columns/instaPagesColumns.js
import InstaPageDropdown from "@/table-dropdowns/InstaPageDropdown";
import type { InstaPage } from "@/table-types/insta-page";
import type { ColumnDef } from "@tanstack/react-table";

export const instaPagesColumns: ColumnDef<InstaPage>[] = [
  {
    accessorKey: "serial",
    header: "ID",
    cell: ({ row }) => row.index + 1,
  },
  {
    accessorKey: "name",
    header: "Name",
  },
  {
    accessorKey: "category",
    header: "Category",
  },
  {
    accessorKey: "page_link",
    header: "Instagram Page",
    cell: ({ row }) => (
      <a
        href={row.original.page_link}
        target="_blank"
        rel="noopener noreferrer"
        style={{ color: "blue", textDecoration: "underline" }}
      >
        {row.original.page_link}
      </a>
    ),
  },
  {
    accessorKey: "price",
    header: "Price (₹)",
  },
  {
    id: "actions",
    header: "Actions",
    cell: ({ row }) => {
      console.log("Row Data:", row.original._id);
      return (
        <InstaPageDropdown
          id={row.original._id}
          rowData={{
            name: row.original.name,
            category: row.original.category,
            page_link: row.original.page_link,
            price: row.original.price,
          }}
        />
      );
    },
  },
];
