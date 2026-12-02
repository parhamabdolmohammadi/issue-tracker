import { Pagination } from "@/app/Components";
import { Suspense } from "react";

interface Props {
  searchParams: Promise<{ page?: string }>; // a Promise in Next.js 15+
}

// Temporary: render Pagination here to try it out (as in the lesson).
// Reading the URL (searchParams / useSearchParams) happens at request time,
// and cacheComponents requires that to be inside a Suspense boundary.
export default function Home({ searchParams }: Props) {
  return (
    <Suspense>
      <HomePagination searchParams={searchParams} />
    </Suspense>
  );
}

const HomePagination = async ({ searchParams }: Props) => {
  const { page } = await searchParams;
  // No ?page= in the URL means page 1.
  const currentPage = parseInt(page ?? "") || 1;

  return <Pagination itemCount={100} pageSize={10} currentPage={currentPage} />;
};
