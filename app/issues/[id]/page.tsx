import IssueStatusBadge from "@/app/Components/IssueStatusBadge";
import prisma from "@/prisma/client";
import { Card, Flex, Heading, Text } from "@radix-ui/themes";
import { notFound } from "next/navigation";

interface Props {
  params: Promise<{ id: string }>;
}

const IssueDetailPage = async ({ params }: Props) => {
  const { id } = await params;

  // Non-numeric ids like /issues/abc would make parseInt return NaN,
  // which Prisma rejects, so show the 404 page instead of crashing.
  if (isNaN(parseInt(id))) notFound();

  const issue = await prisma.issue.findUnique({
    where: { id: parseInt(id) },
  });

  if (!issue) {
    notFound();
  }
  return (
    <div>
      <Heading>{issue.title}</Heading>
      <Flex gap="3" my="2">
        <IssueStatusBadge status={issue.status} />
        <Text>{issue.createdAt.toDateString()}</Text>
      </Flex>
      <Card mt="4">
        <p>{issue.description}</p>
      </Card>
    </div>
  );
};

export default IssueDetailPage;
