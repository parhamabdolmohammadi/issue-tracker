import prisma from "@/prisma/client";
import { Flex, Grid } from "@radix-ui/themes";
import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import IssueChart from "./IssueChart";
import IssueSummary from "./IssueSummary";
import LatestIssues from "./LatestIssues";

export default function Home() {
  return (
    // The dashboard reads from the database at request time, and
    // cacheComponents requires that to be inside a Suspense boundary.
    <Suspense>
      <Dashboard />
    </Suspense>
  );
}

const Dashboard = async () => {
  await connection(); // render at request time (see issues/page.tsx)

  // How many issues have each status.
  const open = await prisma.issue.count({ where: { status: "OPEN" } });
  const inProgress = await prisma.issue.count({
    where: { status: "IN_PROGRESS" },
  });
  const closed = await prisma.issue.count({ where: { status: "CLOSED" } });

  return (
    // 1 column on small screens; from `md` up, 2 columns:
    // summary + chart on the left, latest issues on the right.
    <Grid columns={{ initial: "1", md: "2" }} gap="5">
      <Flex direction="column" gap="5">
        <IssueSummary open={open} inProgress={inProgress} closed={closed} />
        <IssueChart open={open} inProgress={inProgress} closed={closed} />
      </Flex>
      <LatestIssues />
    </Grid>
  );
};

// Shown in the browser tab and in search results.
export const metadata: Metadata = {
  title: "Issue Tracker - Dashboard",
  description: "View a summary of project issues",
};
