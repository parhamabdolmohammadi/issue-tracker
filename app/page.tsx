import { Pagination } from "@/app/Components";

export default function Home() {
  // Temporary: render Pagination here to try it out (as in the lesson).
  return <Pagination itemCount={100} pageSize={10} currentPage={2} />;
}
