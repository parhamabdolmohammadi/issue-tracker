import { Table } from "@radix-ui/themes";
import prisma from "@/prisma/client";
import { IssueStatusBadge, Link } from "@/app/Components";
import IssueActions from "./IssueActions";
import { connection } from "next/server";
import { Status } from "@/app/generated/prisma/client";

interface Props {
  searchParams: Promise<{ status?: string }>; // a Promise in Next.js 15+
}

const IssuesPage = async ({ searchParams }: Props) => {
  // Render at request time. Prisma calls Date.now() internally, which
  // cacheComponents otherwise flags as an "unstable value while prerendering".
  await connection();

  // Only filter by valid statuses; anything else (e.g. ?status=abc) shows all issues.
  // undefined in a Prisma `where` means "don't filter on this field".
  const statuses = Object.values(Status);
  const { status: statusParam } = await searchParams;
  const status = statuses.includes(statusParam as Status)
    ? (statusParam as Status)
    : undefined;

  const issues = await prisma.issue.findMany({
    where: { status },
  });

  return (
    <div>
      <IssueActions />
      <Table.Root variant="surface">
        <Table.Header>
          <Table.Row>
            <Table.ColumnHeaderCell>Issue</Table.ColumnHeaderCell>
            <Table.ColumnHeaderCell className="hidden md:table-cell">
              Status
            </Table.ColumnHeaderCell>
            <Table.ColumnHeaderCell className="hidden md:table-cell">
              Created
            </Table.ColumnHeaderCell>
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
    </div>
  );
};
// export const dynamic = "force-dynamic";

export default IssuesPage;
