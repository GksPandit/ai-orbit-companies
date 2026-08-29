import Link from "next/link";
import { notFound } from "next/navigation";
import { getCompanyBySlug } from "../../../lib/data";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function CompanyDetailPage({
  params,
}: PageProps) {
  const { slug } = await params;

  const company = getCompanyBySlug(slug);

  if (!company) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-black text-white">
      {/* Header */}
      <header className="border-b border-white/10">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <Link
            href="/"
            className="flex items-center gap-3 font-semibold"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/20 bg-white/5">
              <span className="text-sm">◉</span>
            </div>

            <span>AI Orbit</span>
          </Link>

          <nav className="hidden items-center gap-8 text-sm text-white/60 md:flex">
            <Link
              href="/"
              className="transition hover:text-white"
            >
              Tools
            </Link>

            <Link
              href="/"
              className="text-white"
            >
              Companies
            </Link>

            <Link
              href="/"
              className="transition hover:text-white"
            >
              Models
            </Link>

            <Link
              href="/"
              className="transition hover:text-white"
            >
              Learn
            </Link>
          </nav>

          <Link
            href="/"
            className="rounded-lg border border-white/15 px-4 py-2 text-sm transition hover:border-white/30 hover:bg-white/5"
          >
            Explore AI
          </Link>
        </div>
      </header>

      {/* Page */}
      <div className="mx-auto max-w-7xl px-6 py-12">
        {/* Breadcrumb */}
        <div className="mb-8 text-sm text-white/40">
          <Link
            href="/"
            className="transition hover:text-white"
          >
            Companies
          </Link>

          <span className="mx-2">/</span>

          <span className="text-white/70">
            {company.name}
          </span>
        </div>

        {/* Company Hero */}
        <section className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 md:p-10">
          <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
            <div className="flex gap-5">
              {/* Logo */}
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/5 text-3xl font-bold">
                {company.name.charAt(0)}
              </div>

              <div>
                <div className="mb-3 flex flex-wrap items-center gap-3">
                  <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/60">
                    {company.category}
                  </span>

                  <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/60">
                    {company.stage}
                  </span>
                </div>

                <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
                  {company.name}
                </h1>

                <p className="mt-4 max-w-2xl text-base leading-7 text-white/50">
                  {company.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-4 text-sm text-white/50">
                  <span>📍 {company.location}</span>
                  <span>◷ Founded {company.founded}</span>
                  <span>👥 {company.employees} employees</span>
                </div>
              </div>
            </div>

            <a
              href={company.website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-xl border border-white/15 px-5 py-3 text-sm font-medium transition hover:border-white/30 hover:bg-white/5"
            >
              Visit Website ↗
            </a>
          </div>
        </section>

        {/* Main Grid */}
        <div className="mt-8 grid gap-8 lg:grid-cols-3">
          {/* Left */}
          <div className="space-y-8 lg:col-span-2">
            {/* Overview */}
            <section className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 md:p-8">
              <p className="mb-2 text-xs uppercase tracking-[0.2em] text-white/30">
                Overview
              </p>

              <h2 className="text-2xl font-semibold">
                About {company.name}
              </h2>

              <p className="mt-5 leading-8 text-white/55">
                {company.description}
              </p>

              <p className="mt-4 leading-8 text-white/55">
                {company.name} is part of the rapidly evolving
                artificial intelligence ecosystem. The company
                operates in the{" "}
                <span className="text-white">
                  {company.category}
                </span>{" "}
                space and currently has a{" "}
                <span className="text-white">
                  {company.stage}
                </span>{" "}
                company stage.
              </p>
            </section>

            {/* Products */}
            <section className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 md:p-8">
              <div className="mb-6">
                <p className="mb-2 text-xs uppercase tracking-[0.2em] text-white/30">
                  Ecosystem
                </p>

                <h2 className="text-2xl font-semibold">
                  Products & Platforms
                </h2>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {company.products.map((product) => (
                  <div
                    key={product}
                    className="rounded-xl border border-white/10 bg-black p-5 transition hover:border-white/20"
                  >
                    <div className="flex items-center justify-between">
                      <h3 className="font-medium">
                        {product}
                      </h3>

                      <span className="text-white/30">
                        →
                      </span>
                    </div>

                    <p className="mt-2 text-sm text-white/40">
                      AI product and technology platform
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Right */}
          <aside className="space-y-8">
            {/* Score */}
            <section className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
              <p className="text-xs uppercase tracking-[0.2em] text-white/30">
                AI Orbit Score
              </p>

              <div className="mt-5 flex items-end gap-3">
                <span className="text-6xl font-semibold">
                  {company.score}
                </span>

                <span className="mb-2 text-sm text-white/40">
                  / 100
                </span>
              </div>

              <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-white"
                  style={{
                    width: `${company.score}%`,
                  }}
                />
              </div>

              <p className="mt-4 text-sm leading-6 text-white/40">
                Overall ecosystem score based on innovation,
                momentum and enterprise relevance.
              </p>
            </section>

            {/* Metrics */}
            <section className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
              <p className="text-xs uppercase tracking-[0.2em] text-white/30">
                Intelligence
              </p>

              <div className="mt-6 space-y-6">
                <ScoreRow
                  label="Innovation"
                  score={company.innovation}
                />

                <ScoreRow
                  label="Momentum"
                  score={company.momentum}
                />

                <ScoreRow
                  label="Enterprise"
                  score={company.enterprise}
                />
              </div>
            </section>

            {/* Company Info */}
            <section className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
              <p className="text-xs uppercase tracking-[0.2em] text-white/30">
                Company Information
              </p>

              <div className="mt-5 divide-y divide-white/10">
                <InfoRow
                  label="Location"
                  value={company.location}
                />

                <InfoRow
                  label="Founded"
                  value={String(company.founded)}
                />

                <InfoRow
                  label="Employees"
                  value={company.employees}
                />

                <InfoRow
                  label="Stage"
                  value={company.stage}
                />
              </div>
            </section>
          </aside>
        </div>

        {/* Bottom Navigation */}
        <div className="mt-10 flex flex-col gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <Link
            href="/"
            className="text-sm text-white/50 transition hover:text-white"
          >
            ← Back to companies
          </Link>

          <a
            href={company.website}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-white/70 transition hover:text-white"
          >
            Visit {company.name} ↗
          </a>
        </div>
      </div>
    </main>
  );
}

function ScoreRow({
  label,
  score,
}: {
  label: string;
  score: number;
}) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between text-sm">
        <span className="text-white/60">{label}</span>
        <span className="text-white">{score}</span>
      </div>

      <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full rounded-full bg-white"
          style={{
            width: `${score}%`,
          }}
        />
      </div>
    </div>
  );
}

function InfoRow({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center justify-between py-4 text-sm">
      <span className="text-white/40">{label}</span>

      <span className="max-w-[60%] text-right text-white/80">
        {value}
      </span>
    </div>
  );
}