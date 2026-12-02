import { auth } from "@/auth";
import prisma from "@/prisma/client";
import { NextRequest, NextResponse } from "next/server";
import { patchIssueSchema } from "@/app/validationSchemas";

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> } // a Promise in Next.js 15+
) {
  const session = await auth();
  if (!session) return NextResponse.json({}, { status: 401 });

  const { id } = await params;
  const body = await request.json();

  const validation = patchIssueSchema.safeParse(body);
  if (!validation.success)
    return NextResponse.json(validation.error.format(), { status: 400 });

  const { title, description, assignedToUserId } = validation.data;

  // If assigning, make sure the user exists (null means unassign, no check needed).
  if (assignedToUserId) {
    const user = await prisma.user.findUnique({
      where: { id: assignedToUserId },
    });
    if (!user)
      return NextResponse.json({ error: "Invalid user." }, { status: 400 });
  }

  const issueId = parseInt(id);
  if (isNaN(issueId))
    return NextResponse.json({ error: "Invalid issue id" }, { status: 400 });

  const issue = await prisma.issue.findUnique({ where: { id: issueId } });
  if (!issue)
    return NextResponse.json({ error: "Invalid issue" }, { status: 404 });

  const updatedIssue = await prisma.issue.update({
    where: { id: issue.id },
    // Fields left out of the request are undefined, and Prisma leaves those unchanged.
    data: { title, description, assignedToUserId },
  });

  return NextResponse.json(updatedIssue);
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> } // a Promise in Next.js 15+
) {
  const session = await auth();
  if (!session) return NextResponse.json({}, { status: 401 });

  const { id } = await params;

  const issueId = parseInt(id);
  if (isNaN(issueId))
    return NextResponse.json({ error: "Invalid issue id" }, { status: 400 });

  const issue = await prisma.issue.findUnique({ where: { id: issueId } });
  if (!issue)
    return NextResponse.json({ error: "Invalid issue" }, { status: 404 });

  await prisma.issue.delete({ where: { id: issue.id } });

  return NextResponse.json({});
}
