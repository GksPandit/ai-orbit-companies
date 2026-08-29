"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";

interface Company {
  id: number;
  name: string;
  slug: string;
  description: string;
  category: string;
  location: string;
  stage: string;
  score: number;
  founded: number;
  employees: string;
  website: string;
  innovation: number;
  momentum: number;
  enterprise: number;
  products: string[];
}

export default function CompaniesPage() {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [stage, setStage] = useState("");
  const [location, setLocation] = useState("");
  const [sort, setSort] = useState("relevance");

  const categories = useMemo(
    () =>
      Array.from(
        new Set(companies.map((company) => company.category))
      ),
    [companies]
  );

  const stages = useMemo(
    () =>
      Array.from(
        new Set(companies.map((company) => company.stage))
      ),
    [companies]
  );

  const locations = useMemo(
    () =>
      Array.from(
        new Set(companies.map((company) => company.location))
      ),
    [companies]
  );

  async function fetchCompanies() {
    try {
      setLoading(true);

      const params = new URLSearchParams();

      if (search) params.set("search", search);
      if (category) params.set("category", category);
      if (stage) params.set("stage", stage);
      if (location) params.set("location", location);
      if (sort) params.set("sort", sort);

      const response = await fetch(
        `/api/companies?${params.toString()}`,
        {
          cache: "no-store",
        }
      );

      if (!response.ok) {
        throw new Error("Failed to fetch companies");
      }

      const result = await response.json();

      setCompanies(result.data || []);
    } catch (error) {
      console.error(error);
      setCompanies([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchCompanies();
    }, 250);

    return () => clearTimeout(timer);
  }, [search, category, stage, location, sort]);

  function resetFilters() {
    setSearch("");
    setCategory("");
    setStage("");
    setLocation("");
    setSort("relevance");
  }

  return (
    <main className="min-h-screen bg-black text-white">
      {/* Navigation */}
      <header className="border-b border-white/10">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <Link
            href="/"
            className="flex items-center gap-3"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/5">
              ◉
            </div>

            <span className="font-semibold">
              AI Orbit
            </span>
          </Link>

          <nav className="hidden items-center gap-8 text-sm md:flex">
            <Link
              href="/"
              className="text-white/50 transition hover:text-white"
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
              className="text-white/50 transition hover:text-white"
            >
              Models
            </Link>

            <Link
              href="/"
              className="text-white/50 transition hover:text-white"
            >
              Learn
            </Link>
          </nav>

          <button className="rounded-lg border border-white/15 px-4 py-2 text-sm transition hover:bg-white/5">
            Explore AI
          </button>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-7xl px-6 pb-8 pt-14">
        <p className="text-xs uppercase tracking-[0.25em] text-white/30">
          AI Ecosystem
        </p>

        <h1 className="mt-4 text-5xl font-semibold tracking-tight md:text-6xl">
          Companies
        </h1>

        <p className="mt-5 max-w-2xl text-base leading-7 text-white/45">
          Discover the companies building, powering and
          shaping the future of artificial intelligence.
        </p>

        {/* Search */}
        <div className="mt-10">
          <div className="flex items-center rounded-xl border border-white/10 bg-white/[0.02] px-4 transition focus-within:border-white/25">
            <span className="mr-3 text-white/30">
              ⌕
            </span>

            <input
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              placeholder="Search companies..."
              className="h-12 w-full bg-transparent text-sm text-white outline-none placeholder:text-white/25"
            />
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="mx-auto max-w-7xl px-6">
        <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-sm font-semibold">
              Filters
            </h2>

            <button
              onClick={resetFilters}
              className="text-sm text-white/40 transition hover:text-white"
            >
              Reset
            </button>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <FilterSelect
              label="Category"
              value={category}
              onChange={setCategory}
              options={categories}
              placeholder="All categories"
            />

            <FilterSelect
              label="Stage"
              value={stage}
              onChange={setStage}
              options={stages}
              placeholder="All stages"
            />

            <FilterSelect
              label="Location"
              value={location}
              onChange={setLocation}
              options={locations}
              placeholder="All locations"
            />
          </div>
        </div>
      </section>

      {/* Results Header */}
      <section className="mx-auto max-w-7xl px-6 pt-8">
        <div className="flex items-center justify-between gap-4">
          <p className="text-sm text-white/40">
            {loading
              ? "Loading companies..."
              : `${companies.length} companies`}
          </p>

          <select
            value={sort}
            onChange={(e) =>
              setSort(e.target.value)
            }
            className="rounded-lg border border-white/10 bg-black px-4 py-2 text-sm text-white outline-none"
          >
            <option value="relevance">
              Sort: Relevance
            </option>

            <option value="score-desc">
              Score: High to Low
            </option>

            <option value="score-asc">
              Score: Low to High
            </option>

            <option value="name-asc">
              Name: A-Z
            </option>

            <option value="name-desc">
              Name: Z-A
            </option>
          </select>
        </div>
      </section>

      {/* Companies */}
      <section className="mx-auto max-w-7xl px-6 pb-16 pt-5">
        {loading ? (
          <LoadingGrid />
        ) : companies.length === 0 ? (
          <EmptyState resetFilters={resetFilters} />
        ) : (
          <div className="grid gap-5 md:grid-cols-2">
            {companies.map((company) => (
              <CompanyCard
                key={company.id}
                company={company}
              />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

function FilterSelect({
  label,
  value,
  onChange,
  options,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: string[];
  placeholder: string;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs text-white/40">
        {label}
      </span>

      <select
        value={value}
        onChange={(e) =>
          onChange(e.target.value)
        }
        className="h-11 w-full rounded-lg border border-white/10 bg-black px-3 text-sm text-white outline-none transition hover:border-white/20 focus:border-white/30"
      >
        <option value="">
          {placeholder}
        </option>

        {options.map((option) => (
          <option
            key={option}
            value={option}
          >
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}

function CompanyCard({
  company,
}: {
  company: Company;
}) {
  return (
    <article className="group rounded-2xl border border-white/10 bg-white/[0.02] p-5 transition duration-200 hover:border-white/20 hover:bg-white/[0.035]">
      <div className="flex items-start justify-between gap-4">
        <div className="flex gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 font-semibold">
            {company.name.charAt(0)}
          </div>

          <div>
            <h3 className="font-semibold">
              {company.name}
            </h3>

            <p className="mt-1 text-xs text-white/35">
              {company.category}
            </p>
          </div>
        </div>

        <div className="rounded-lg border border-white/10 px-3 py-1 text-xs font-medium">
          {company.score}
        </div>
      </div>

      <p className="mt-5 line-clamp-2 text-sm leading-6 text-white/50">
        {company.description}
      </p>

      <div className="mt-5 flex flex-wrap gap-2">
        <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/45">
          {company.location}
        </span>

        <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/45">
          {company.stage}
        </span>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
        <span className="text-xs text-white/35">
          AI Orbit Score
        </span>

        <Link
          href={`/companies/${company.slug}`}
          className="text-sm text-white/60 transition group-hover:text-white"
        >
          View company →
        </Link>
      </div>
    </article>
  );
}

function LoadingGrid() {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {[1, 2, 3, 4].map((item) => (
        <div
          key={item}
          className="h-56 animate-pulse rounded-2xl border border-white/10 bg-white/[0.03]"
        />
      ))}
    </div>
  );
}

function EmptyState({
  resetFilters,
}: {
  resetFilters: () => void;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-12 text-center">
      <div className="text-3xl">⌕</div>

      <h2 className="mt-4 text-xl font-semibold">
        No companies found
      </h2>

      <p className="mt-2 text-sm text-white/40">
        Try changing your search or filters.
      </p>

      <button
        onClick={resetFilters}
        className="mt-6 rounded-lg border border-white/15 px-4 py-2 text-sm transition hover:bg-white/5"
      >
        Clear filters
      </button>
    </div>
  );
}