"use client";
import { Skeleton } from "@/app/Components";
import type { Issue, User } from "@/app/generated/prisma/client";
import { Select } from "@radix-ui/themes";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";

// Radix Select doesn't allow "" as an item value, so "Unassigned" uses this
// placeholder value and is sent to the API as null.
const UNASSIGNED = "unassigned";

const AssigneeSelect = ({ issue }: { issue: Issue }) => {
  const { data: users, error, isLoading } = useUsers();

  if (isLoading) return <Skeleton />;

  // Assigning is optional, so if users can't be loaded just hide the dropdown.
  if (error) return null;

  const assignIssue = (userId: string) => {
    axios
      .patch("/api/issues/" + issue.id, {
        assignedToUserId: userId === UNASSIGNED ? null : userId,
      })
      .catch(() => {
        toast.error("Changes could not be saved.");
      });
  };

  return (
    <>
      <Select.Root
        defaultValue={issue.assignedToUserId || UNASSIGNED}
        onValueChange={assignIssue}
      >
        <Select.Trigger placeholder="Assign..."></Select.Trigger>
        <Select.Content>
          <Select.Group>
            <Select.Label>Suggestions</Select.Label>
            <Select.Item value={UNASSIGNED}>Unassigned</Select.Item>
            {users?.map((user) => (
              <Select.Item key={user.id} value={user.id}>
                {user.name}
              </Select.Item>
            ))}
          </Select.Group>
        </Select.Content>
      </Select.Root>
      {/* Renders the toast popups triggered by toast.error() above. */}
      <Toaster />
    </>
  );
};

// Custom hook: hides the React Query details so the component just asks for users.
const useUsers = () =>
  useQuery<User[]>({
    queryKey: ["users"], // identifies this data in React Query's cache
    queryFn: () => axios.get<User[]>("/api/users").then((res) => res.data),
    staleTime: 60 * 1000, // treat the list as fresh for 60s, so no refetch in that time
    retry: 3, // retry a failed request up to 3 times
  });

export default AssigneeSelect;
