"use client";

import type { Issue } from "@/app/generated/prisma/client";
import dynamic from "next/dynamic";
import IssueFormSkeleton from "./IssueFormSkeleton";

// Load the whole form in the browser only (SimpleMDE needs browser APIs) and
// show the skeleton until it's ready, so the title, editor and button appear
// together instead of the editor popping in late and pushing the button down.
// `ssr: false` is only allowed in Client Components, hence this wrapper.
const IssueForm = dynamic(() => import("./issueForm"), {
  ssr: false,
  loading: () => <IssueFormSkeleton />,
});

const DynamicIssueForm = ({ issue }: { issue?: Issue }) => {
  return <IssueForm issue={issue} />;
};

export default DynamicIssueForm;
