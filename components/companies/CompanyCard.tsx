"use client";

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
}

interface CompanyCardProps {
  company: Company;
}

export default function CompanyCard({ company }: CompanyCardProps) {
  return (
    <Link
      href={`/companies/${company.slug}`}
      className="group block rounded-2xl border border-[#202020] bg-[#0b0b0b] p-5 transition-all duration-300 hover:border-[#3a3a3a] hover:bg-[#101010]"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex min-w-0 items-center gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#292929] bg-[#151515] text-lg font-semibold text-white">
            {company.name.charAt(0)}
          </div>

          <div className="min-w-0">
            <h3 className="truncate text-base font-semibold text-white">
              {company.name}
            </h3>

            <p className="mt-1 text-xs text-neutral-500">
              {company.category}
            </p>
          </div>
        </div>

        <div className="shrink-0 rounded-lg border border-[#292929] bg-[#111111] px-2.5 py-1.5 text-xs font-medium text-white">
          {company.score}
        </div>
      </div>

      <p className="mt-5 line-clamp-2 text-sm leading-6 text-neutral-400">
        {company.description}
      </p>

      <div className="mt-5 flex flex-wrap items-center gap-2">
        <span className="rounded-full border border-[#252525] px-3 py-1 text-xs text-neutral-400">
          {company.location}
        </span>

        <span className="rounded-full border border-[#252525] px-3 py-1 text-xs text-neutral-400">
          {company.stage}
        </span>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-[#1d1d1d] pt-4">
        <span className="text-xs text-neutral-500">View company</span>

        <span className="text-sm text-neutral-400 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-white">
          →
        </span>
      </div>
    </Link>
  );
}