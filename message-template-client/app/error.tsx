"use client";

import { RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

const ErrorPage = ({ retry }: { retry: () => void }) => (
  <main id="main-content" className="mx-auto flex w-full max-w-7xl flex-1 flex-col items-center justify-center gap-6 px-5 py-24 text-center">
    <h1 className="text-2xl font-semibold tracking-tight">Couldn’t load templates.</h1>
    <Button onClick={retry} className="h-11 rounded-xl px-6"><RefreshCw className="size-4" /> Try again</Button>
  </main>
);

export default ErrorPage;
