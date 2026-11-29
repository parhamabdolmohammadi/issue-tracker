import type { Status } from "@/app/generated/prisma/client";
import { Badge } from "@radix-ui/themes";

// One entry per Status in schema.prisma. Typing it as Record<Status, ...>
// means TypeScript errors if a new status is added and not mapped here.
const statusMap: Record<
  Status,
  { label: string; color: "red" | "violet" | "green" }
> = {
  OPEN: { label: "Open", color: "red" },
  IN_PROGRESS: { label: "In Progress", color: "violet" },
  CLOSED: { label: "Closed", color: "green" },
};

const IssueStatusBadge = ({ status }: { status: Status }) => {
  return (
    <Badge color={statusMap[status].color}>{statusMap[status].label}</Badge>
  );
};

export default IssueStatusBadge;
