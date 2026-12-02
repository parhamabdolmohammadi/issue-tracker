"use client";
import type { Status } from "@/app/generated/prisma/client";
import { Select } from "@radix-ui/themes";
import { useRouter, useSearchParams } from "next/navigation";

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
  const router = useRouter();
  const searchParams = useSearchParams();

  return (
    <Select.Root
      // Show the status from the URL, so the filter is still selected after a reload.
      defaultValue={searchParams.get("status") || ALL}
      onValueChange={(status) => {
        // Build the new query, keeping the current sort order (?orderBy=...).
        const params = new URLSearchParams();
        if (status !== ALL) params.append("status", status);
        if (searchParams.get("orderBy"))
          params.append("orderBy", searchParams.get("orderBy")!);

        const query = params.size ? "?" + params.toString() : "";
        router.push("/issues" + query);
      }}
    >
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
