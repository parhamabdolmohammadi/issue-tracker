import { Skeleton } from "@/app/Components";
import { Box } from "@radix-ui/themes";

// Mirrors IssueForm: title input + markdown editor.
const IssueFormSkeleton = () => {
  return (
    <Box className="max-w-xl">
      <Skeleton height="2rem" />
      <Skeleton height="20rem" />
    </Box>
  );
};

export default IssueFormSkeleton;
