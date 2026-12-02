"use client";
import type { Status } from "@/app/generated/prisma/client";
import { Select } from "@radix-ui/themes";

// Radix Select doesn't allow "" as an item value, so "All" uses this
// placeholder value instead of an empty string.
const ALL = "ALL";

const statuses: { label: string; value?: Status }[] = [
  { label: "All" },
  { label: "Open", value: "OPEN" },
  { label: "In Progress", value: "IN_PROGRESS" },
  { label: "Closed", value: "CLOSED" },
];

const IssueStatusFilter = () => {
  return (
    <Select.Root>
      <Select.Trigger placeholder="Filter by status..." />
      <Select.Content>
        {statuses.map((status) => (
          <Select.Item key={status.value ?? ALL} value={status.value ?? ALL}>
            {status.label}
          </Select.Item>
        ))}
      </Select.Content>
    </Select.Root>
  );
};

export default IssueStatusFilter;
