import Link from "next/link";

export default function CompanyNotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#050505] px-6 text-white">
      <div className="text-center">
        <p className="text-xs uppercase tracking-[0.25em] text-neutral-600">
          AI Orbit
        </p>

        <h1 className="mt-4 text-4xl font-semibold">
          Company not found
        </h1>

        <p className="mt-3 text-sm text-neutral-500">
          The company you are looking for does not exist.
        </p>

        <Link
          href="/"
          className="mt-7 inline-flex rounded-xl border border-[#292929] px-5 py-3 text-sm text-neutral-300 transition hover:border-[#444] hover:text-white"
        >
          ← Back to companies
        </Link>
      </div>
    </main>
  );
}