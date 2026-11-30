// Next.js 16 renamed middleware.ts to proxy.ts.
// Auth.js runs the `authorized` callback from auth.ts for the paths below.
export { auth as proxy } from "@/auth";

export const config = {
  matcher: ["/issues/new", "/issues/:id/edit"],
};
