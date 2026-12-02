import { Box, Button, Flex } from "@radix-ui/themes";
import Link from "next/link";
import { Suspense } from "react";
import IssueStatusFilter from "./IssueStatusFilter";

const IssueActions = () => {
  return (
    // Filter on the left, New Issue button on the right.
    <Flex mb="5" justify="between">
      {/* IssueStatusFilter reads the URL with useSearchParams, which Next.js
          requires to be inside a Suspense boundary (loading.tsx is prerendered).
          The empty Box keeps the button on the right until the filter appears. */}
      <Suspense fallback={<Box />}>
        <IssueStatusFilter />
      </Suspense>
      <Button>
        <Link href="/issues/new">New Issue</Link>
      </Button>
    </Flex>
  );
};

export default IssueActions;
