"use client";
import { SessionProvider } from "next-auth/react";
import { PropsWithChildren } from "react";

// SessionProvider uses React context, so it has to live in a Client Component.
const AuthProvider = ({ children }: PropsWithChildren) => {
  return <SessionProvider>{children}</SessionProvider>;
};

export default AuthProvider;
