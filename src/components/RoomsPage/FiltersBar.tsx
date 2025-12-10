import React from "react";
import { Search, Filter, Users, Calendar as CalendarIcon } from "lucide-react";

type FiltersProps = {
  query: string;
  onQuery: (v: string) => void;
  guestCount: number;
  setGuestCount: (v: number) => void;
  nights: number;
  setNights: (v: number) => void;
  filterView: string | null;
  setFilterView: (v: string | null) => void;
  maxPrice: number | null;
  setMaxPrice: (v: number | null) => void;
};

export default function FiltersBar({
  query,
  onQuery,
  guestCount,
  setGuestCount,
  nights,
  setNights,
  filterView,
  setFilterView,
  maxPrice,
  setMaxPrice,
}: FiltersProps) {
  return (
    <div className="sticky top-6 z-30 mt-8">
      <div className="backdrop-blur bg-white/60 border border-transparent rounded-2xl p-4 flex flex-col sm:flex-row items-center gap-3 shadow-[0_6px_20px_rgba(0,0,0,0.04)]">
        <div className="flex-1 flex items-center gap-3">
          <Search className="w-4 h-4 text-[#777777]" />
          <input
            value={query}
            onChange={(e) => onQuery(e.target.value)}
            placeholder="Search rooms"
            className="bg-transparent outline-none text-sm w-full"
          />
        </div>
        <div className="flex items-center gap-3 flex-wrap justify-center">
          <div className="flex items-center gap-2 text-sm text-[#777777]">
            <CalendarIcon className="w-4 h-4" /> Nights
            <input
              type="number"
              value={nights}
              onChange={(e) => setNights(Math.max(1, Number(e.target.value)))}
              className="w-16 bg-transparent text-sm outline-none"
            />
          </div>
          <div className="flex items-center gap-2 text-sm text-[#777777]">
            <Users className="w-4 h-4" /> Guests
            <input
              type="number"
              value={guestCount}
              onChange={(e) => setGuestCount(Math.max(1, Number(e.target.value)))}
              className="w-12 bg-transparent text-sm outline-none"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-[#777777]" />
            <select
              value={filterView ?? ""}
              onChange={(e) => setFilterView(e.target.value || null)}
              className="text-sm bg-transparent outline-none"
            >
              <option value="">Any view</option>
              <option value="sea">Sea</option>
              <option value="garden">Garden</option>
              <option value="city">City</option>
            </select>
          </div>
          <div className="flex items-center gap-2 text-sm text-[#777777]">
            <span>Max</span>
            <input
              type="number"
              placeholder="—"
              value={maxPrice ?? ""}
              onChange={(e) => setMaxPrice(e.target.value ? Number(e.target.value) : null)}
              className="w-20 bg-transparent outline-none text-sm"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
