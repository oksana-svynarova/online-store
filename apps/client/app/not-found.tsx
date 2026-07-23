import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex h-full flex-col items-center justify-center gap-2 py-10">
      <p className="text-9xl font-bold leading-45 text-orange-500">
        404
      </p>
      <h2 className="text-xl font-semibold">
        Oops! Page Not Found
      </h2>
      <p>
        It seems like you&apos;ve wandered off the path. The
        page you&apos;re looking for doesn&apos;t exist or
        has been moved.
      </p>
      <Link
        href="/"
        className="mt-4 px-12 py-3 rounded-md bg-teal-500 cursor-pointer text-sm font-semibold transition duration-300 hover:bg-teal-600"
      >
        Back to Home
      </Link>
    </main>
  );
}
