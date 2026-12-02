"use client";
import {
  environmentManager,
  QueryClient,
  QueryClientProvider as ReactQueryClientProvider,
} from "@tanstack/react-query";
import { PropsWithChildren } from "react";

// One QueryClient per browser tab, but a fresh one for every server render,
// so cached data is never shared between different users' requests.
let browserQueryClient: QueryClient | undefined;

const getQueryClient = () => {
  if (environmentManager.isServer()) return new QueryClient();
  if (!browserQueryClient) browserQueryClient = new QueryClient();
  return browserQueryClient;
};

// QueryClientProvider uses React context, so it has to be a Client Component.
const QueryClientProvider = ({ children }: PropsWithChildren) => {
  return (
    <ReactQueryClientProvider client={getQueryClient()}>
      {children}
    </ReactQueryClientProvider>
  );
};

export default QueryClientProvider;
