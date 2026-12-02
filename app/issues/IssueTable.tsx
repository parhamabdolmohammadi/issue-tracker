import { IssueStatusBadge, Link } from "@/app/Components";
import type { Issue } from "@/app/generated/prisma/client";
import { ArrowUpIcon } from "@radix-ui/react-icons";
import { Table } from "@radix-ui/themes";
import NextLink from "next/link";

// The query string the issues page understands, e.g. ?status=OPEN&orderBy=title&page=2
export interface IssueQuery {
  status?: string;
  orderBy?: keyof Issue;
  page?: string;
}

interface Props {
  searchParams: IssueQuery; // already awaited by the page
  issues: Issue[];
}

const IssueTable = ({ searchParams, issues }: Props) => {
  return (
    <Table.Root variant="surface">
      <Table.Header>
        <Table.Row>
          {columns.map((column) => (
            <Table.ColumnHeaderCell
              key={column.value}
              className={column.className}
            >
              {/* Keep the current query (e.g. ?status=OPEN) and add orderBy. */}
              <NextLink
                href={{
                  pathname: "/issues",
                  query: { ...searchParams, orderBy: column.value },
                }}
              >
                {column.label}
              </NextLink>
              {/* Arrow next to the column we're sorting by. */}
              {column.value === searchParams.orderBy && (
                <ArrowUpIcon className="inline" />
              )}
            </Table.ColumnHeaderCell>
          ))}
        </Table.Row>
      </Table.Header>
      <Table.Body>
        {issues.map((issue) => (
          <Table.Row key={issue.id}>
            <Table.Cell>
              <Link href={`/issues/${issue.id}`}>{issue.title}</Link>

              {/* On small screens the Status column is hidden, so show it here */}
              <div className="block md:hidden">
                <IssueStatusBadge status={issue.status} />
              </div>
            </Table.Cell>
            <Table.Cell className="hidden md:table-cell">
              <IssueStatusBadge status={issue.status} />
            </Table.Cell>
            <Table.Cell className="hidden md:table-cell">
              {issue.createdAt.toDateString()}
            </Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
    </Table.Root>
  );
};

// The table columns; `value` is the Issue field each column sorts by.
const columns: { label: string; value: keyof Issue; className?: string }[] = [
  { label: "Issue", value: "title" },
  { label: "Status", value: "status", className: "hidden md:table-cell" },
  { label: "Created", value: "createdAt", className: "hidden md:table-cell" },
];

// Just the field names, so the page can check ?orderBy= without knowing about labels or classes.
export const columnNames = columns.map((column) => column.value);

export default IssueTable;
