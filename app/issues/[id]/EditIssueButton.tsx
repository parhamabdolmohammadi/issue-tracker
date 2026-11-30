import { Pencil2Icon } from "@radix-ui/react-icons";
import { Button } from "@radix-ui/themes";
import Link from "next/link";

const EditIssueButton = ({ issueId }: { issueId: number }) => {
  return (
    // asChild renders the Button's styles on the Link itself,
    // so the whole button (icon and padding too) is clickable.
    <Button asChild>
      <Link href={`/issues/${issueId}/edit`}>
        <Pencil2Icon />
        Edit Issue
      </Link>
    </Button>
  );
};

export default EditIssueButton;
