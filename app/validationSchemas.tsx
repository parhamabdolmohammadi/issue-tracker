import { z } from "zod";

export const createIssueSchema = z.object({
  title: z.string().min(1, "Title is required."),
  description: z.string().min(1, "Description is required"),
});

// For PATCH, every field is optional so the client can send only what changed,
// e.g. just { assignedToUserId } from the assignee dropdown.
// assignedToUserId can be null to unassign the issue.
export const patchIssueSchema = z.object({
  title: z.string().min(1, "Title is required.").max(255).optional(),
  description: z.string().min(1, "Description is required").max(65535).optional(),
  assignedToUserId: z
    .string()
    .min(1, "AssignedToUserId is required.")
    .max(255)
    .optional()
    .nullable(),
});
