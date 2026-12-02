import { Table } from "@radix-ui/themes";
import prisma from "@/prisma/client";
import { IssueStatusBadge, Link, Pagination } from "@/app/Components";
import IssueActions from "./IssueActions";
import { connection } from "next/server";
import { Issue, Status } from "@/app/generated/prisma/client";
import NextLink from "next/link";
import { ArrowUpIcon } from "@radix-ui/react-icons";

interface Props {
  // a Promise in Next.js 15+
  searchParams: Promise<{
    status?: string;
    orderBy?: keyof Issue;
    page?: string;
  }>;
}

// The table columns; `value` is the Issue field each column sorts by.
const columns: { label: string; value: keyof Issue; className?: string }[] = [
  { label: "Issue", value: "title" },
  { label: "Status", value: "status", className: "hidden md:table-cell" },
  { label: "Created", value: "createdAt", className: "hidden md:table-cell" },
];

const IssuesPage = async ({ searchParams }: Props) => {
  // Render at request time. Prisma calls Date.now() internally, which
  // cacheComponents otherwise flags as an "unstable value while prerendering".
  await connection();

  const params = await searchParams;

  // Only filter by valid statuses; anything else (e.g. ?status=abc) shows all issues.
  // undefined in a Prisma `where` means "don't filter on this field".
  const statuses = Object.values(Status);
  const { status: statusParam } = params;
  const status = statuses.includes(statusParam as Status)
    ? (statusParam as Status)
    : undefined;

  // Only sort by one of our columns; anything else (e.g. ?orderBy=abc) is ignored,
  // so Prisma returns the issues in its default order.
  const orderBy = columns
    .map((column) => column.value)
    .includes(params.orderBy!)
    ? { [params.orderBy!]: "asc" as const }
    : undefined;

  // No ?page= (or an invalid one) means page 1.
  const page = parseInt(params.page ?? "") || 1;
  const pageSize = 10;

  const where = { status };

  const issues = await prisma.issue.findMany({
    where,
    orderBy,
    skip: (page - 1) * pageSize, // skip the issues on earlier pages
    take: pageSize, // and return one page's worth
  });

  // Total matching issues (same filter), so Pagination can work out the page count.
  const issueCount = await prisma.issue.count({ where });

  return (
    <div>
      <IssueActions />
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
                    query: { ...params, orderBy: column.value },
                  }}
                >
                  {column.label}
                </NextLink>
                {/* Arrow next to the column we're sorting by. */}
                {column.value === params.orderBy && (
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
      <Pagination
        pageSize={pageSize}
        currentPage={page}
        itemCount={issueCount}
      />
    </div>
  );
};
// export const dynamic = "force-dynamic";

export default IssuesPage;
