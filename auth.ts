import prisma from "@/prisma/client";
import { PrismaAdapter } from "@auth/prisma-adapter";
import NextAuth from "next-auth";
import Google from "next-auth/providers/google";

// Google reads AUTH_GOOGLE_ID and AUTH_GOOGLE_SECRET from .env automatically.
export const { handlers, signIn, signOut, auth } = NextAuth({
  adapter: PrismaAdapter(prisma),
  providers: [Google],
  // Store the session in a signed cookie (JWT) instead of the Session table.
  session: { strategy: "jwt" },
});
