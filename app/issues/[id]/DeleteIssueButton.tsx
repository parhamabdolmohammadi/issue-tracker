import { Button } from "@radix-ui/themes";

// The confirmation dialog and the actual delete request are added in the
// next lessons; for now this only renders the button.
const DeleteIssueButton = ({ issueId }: { issueId: number }) => {
  return <Button color="red">Delete Issue</Button>;
};

export default DeleteIssueButton;
