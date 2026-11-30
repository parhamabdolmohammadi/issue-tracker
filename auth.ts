import NextAuth from "next-auth";
import Google from "next-auth/providers/google";

// Google reads AUTH_GOOGLE_ID and AUTH_GOOGLE_SECRET from .env automatically.
export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [Google],
});
