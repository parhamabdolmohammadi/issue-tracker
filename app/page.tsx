import { Suspense } from "react";
import LatestIssues from "./LatestIssues";

export default function Home() {
  return (
    // LatestIssues reads from the database at request time, and
    // cacheComponents requires that to be inside a Suspense boundary.
    <Suspense>
      <LatestIssues />
    </Suspense>
  );
}
