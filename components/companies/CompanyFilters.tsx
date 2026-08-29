"use client";

interface CompanyFiltersProps {
  category: string;
  stage: string;
  location: string;
  onCategoryChange: (value: string) => void;
  onStageChange: (value: string) => void;
  onLocationChange: (value: string) => void;
  onReset: () => void;
}

export default function CompanyFilters({
  category,
  stage,
  location,
  onCategoryChange,
  onStageChange,
  onLocationChange,
  onReset,
}: CompanyFiltersProps) {
  return (
    <aside className="w-full shrink-0 lg:w-64">
      <div className="sticky top-24 rounded-2xl border border-[#202020] bg-[#0b0b0b] p-5">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-white">Filters</h2>

          <button
            onClick={onReset}
            className="text-xs text-neutral-500 transition hover:text-white"
          >
            Reset
          </button>
        </div>

        <div className="space-y-6">
          <div>
            <label className="mb-2 block text-xs text-neutral-500">
              Category
            </label>

            <select
              value={category}
              onChange={(e) => onCategoryChange(e.target.value)}
              className="w-full rounded-xl border border-[#252525] bg-[#111111] px-3 py-2.5 text-sm text-white outline-none transition focus:border-[#555]"
            >
              <option value="">All categories</option>
              <option value="AI Research">AI Research</option>
              <option value="AI Infrastructure">AI Infrastructure</option>
              <option value="AI Applications">AI Applications</option>
              <option value="Robotics">Robotics</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-xs text-neutral-500">
              Stage
            </label>

            <select
              value={stage}
              onChange={(e) => onStageChange(e.target.value)}
              className="w-full rounded-xl border border-[#252525] bg-[#111111] px-3 py-2.5 text-sm text-white outline-none transition focus:border-[#555]"
            >
              <option value="">All stages</option>
              <option value="Public">Public</option>
              <option value="Private">Private</option>
              <option value="Startup">Startup</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-xs text-neutral-500">
              Location
            </label>

            <select
              value={location}
              onChange={(e) => onLocationChange(e.target.value)}
              className="w-full rounded-xl border border-[#252525] bg-[#111111] px-3 py-2.5 text-sm text-white outline-none transition focus:border-[#555]"
            >
              <option value="">All locations</option>
              <option value="United States">United States</option>
              <option value="United Kingdom">United Kingdom</option>
              <option value="Canada">Canada</option>
              <option value="France">France</option>
              <option value="Germany">Germany</option>
            </select>
          </div>
        </div>
      </div>
    </aside>
  );
}