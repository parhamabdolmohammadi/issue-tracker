import { auth } from "@/auth";
import prisma from "@/prisma/client";
import { Box, Flex, Grid } from "@radix-ui/themes";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { cache } from "react";
import DeleteIssueButton from "./DeleteIssueButton";
import EditIssueButton from "./EditIssueButton";
import IssueDetails from "./IssueDetails";
import AssigneeSelect from "./AsigneeSelect";

interface Props {
  params: Promise<{ id: string }>;
}

// Both the page and generateMetadata need the issue. React's cache() remembers
// the result for the current request, so the second call with the same id
// reuses it instead of querying the database again.
const fetchIssue = cache((issueId: number) =>
  prisma.issue.findUnique({ where: { id: issueId } })
);

const IssueDetailPage = async ({ params }: Props) => {
  const { id } = await params;

  // Non-numeric ids like /issues/abc would make parseInt return NaN,
  // which Prisma rejects, so show the 404 page instead of crashing.
  if (isNaN(parseInt(id))) notFound();

  await connection(); // render at request time (see edit/page.tsx)

  const issue = await fetchIssue(parseInt(id));

  if (!issue) notFound();

  // Auth.js v5's replacement for getServerSession(authOptions).
  const session = await auth();

  return (
    // 1 column on phones; from the `sm` breakpoint up, 5 columns where the
    // details take 4 and the action buttons take 1.
    <Grid columns={{ initial: "1", sm: "5" }} gap="5">
      <Box className="sm:col-span-4">
        <IssueDetails issue={issue} />
      </Box>
      {/* Only logged-in users can edit or delete. */}
      {session && (
        <Box>
          <Flex direction="column" gap="4">
            <AssigneeSelect issue={issue} />
            <EditIssueButton issueId={issue.id} />
            <DeleteIssueButton issueId={issue.id} />
          </Flex>
        </Box>
      )}
    </Grid>
  );
};

export default IssueDetailPage;

// Metadata that depends on the issue, so it's generated per request.
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  if (isNaN(parseInt(id))) return {}; // the page shows a 404 for these

  await connection(); // same reason as in the page above

  const issue = await fetchIssue(parseInt(id));

  return {
    title: issue?.title,
    description: "Details of issue " + issue?.id,
  };
}
