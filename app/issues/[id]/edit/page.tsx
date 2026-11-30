import prisma from "@/prisma/client";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import DynamicIssueForm from "../../_components/DynamicIssueForm";

interface Props {
  params: Promise<{ id: string }>; // a Promise in Next.js 15+
}

const EditIssuePage = async ({ params }: Props) => {
  const { id } = await params;
  if (isNaN(parseInt(id))) notFound();

  // Render at request time. Prisma calls Date.now() internally, which
  // cacheComponents otherwise flags as an "unstable value while prerendering".
  await connection();

  const issue = await prisma.issue.findUnique({
    where: { id: parseInt(id) },
  });

  if (!issue) notFound();

  return <DynamicIssueForm issue={issue} />;
};

export default EditIssuePage;
