import { Pagination } from "@/app/Components";
import { Status } from "@/app/generated/prisma/client";
import prisma from "@/prisma/client";
import { Flex } from "@radix-ui/themes";
import type { Metadata } from "next";
import { connection } from "next/server";
import IssueActions from "./IssueActions";
import IssueTable, { columnNames, IssueQuery } from "./IssueTable";

interface Props {
  searchParams: Promise<IssueQuery>; // a Promise in Next.js 15+
}

const IssuesPage = async ({ searchParams }: Props) => {
  // Render at request time. Prisma calls Date.now() internally, which
  // cacheComponents otherwise flags as an "unstable value while prerendering".
  await connection();

  const params = await searchParams;

  // Only filter by valid statuses; anything else (e.g. ?status=abc) shows all issues.
  // undefined in a Prisma `where` means "don't filter on this field".
  const statuses = Object.values(Status);
  const status = statuses.includes(params.status as Status)
    ? (params.status as Status)
    : undefined;

  // Only sort by one of the table's columns; anything else (e.g. ?orderBy=abc) is ignored,
  // so Prisma returns the issues in its default order.
  const orderBy = columnNames.includes(params.orderBy!)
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
    <Flex direction="column" gap="3">
      <IssueActions />
      <IssueTable searchParams={params} issues={issues} />
      <Pagination
        pageSize={pageSize}
        currentPage={page}
        itemCount={issueCount}
      />
    </Flex>
  );
};

export default IssuesPage;

export const metadata: Metadata = {
  title: "Issue Tracker - Issue List",
  description: "View all project issues",
};
