"use client";

import { useEffect } from "react";

export default function ErrorPage({
  error,
  reset,
}: Readonly<{
  error: Error & { digest?: string };
  reset: () => void;
}>) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="flex h-full flex-col items-center py-10 justify-center gap-2">
      <p className="text-9xl font-bold leading-45 text-orange-500">
        Oh, no!
      </p>
      <h2 className="text-xl font-semibold">
        Something went wrong!
      </h2>
      <button
        className="mt-4 rounded-md bg-teal-500 cursor-pointer px-12 py-3 text-sm font-semibold transition duration-300 hover:bg-teal-600"
        onClick={() => reset()}
      >
        Try again
      </button>
    </main>
  );
}
