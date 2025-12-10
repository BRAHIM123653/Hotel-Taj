import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  X,
  Filter,
  ChevronDown,
  Check,
  RefreshCw,
  Tag,
  DollarSign,
  Star,
  Clock,
  Heart,
  Slash,
} from "lucide-react";

/**
 * Advanced FiltersBar
 * - Designed for white-background pages (light surfaces, soft borders, dark text)
 * - Highly-interactive: debounced search, multi-select category, price chips,
 *   availability toggle, favorites-only, applied-filter chips with remove
 * - Polished micro-interactions powered by Framer Motion
 * - Accessible (ARIA, keyboard support, focus-visible)
 *
 * Usage:
 * <FiltersBar filters={filters} setFilters={setFilters} onChange={handler} />
 */

export type Filters = {
  search: string;
  category: string[]; // multi-select
  price: string[]; // multi-select ($, $$, $$$)
  favoritesOnly?: boolean;
  availableNow?: boolean;
  sortBy?: "relevance" | "rating" | "price-low" | "price-high" | "newest";
};

interface FiltersBarProps {
  filters: Filters;
  setFilters: React.Dispatch<React.SetStateAction<Filters>>;
  categories?: string[];
  priceTiers?: string[];
  debounceDelay?: number;
  className?: string;
  onChange?: (filters: Filters) => void;
}

/* sensible defaults */
const DEFAULT_CATEGORIES = [
  "Breakfast",
  "Brunch",
  "Lunch",
  "Dinner",
  "Dessert",
  "Drinks",
  "Vegan",
  "Gluten-Free",
];
const DEFAULT_PRICE_TIERS = ["$", "$$", "$$$"];

/* hooks */
function useDebouncedValue<T>(value: T, delay = 300) {
  const [v, setV] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setV(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return v;
}

function useClickOutside<T extends HTMLElement>(handler: () => void) {
  const ref = useRef<T | null>(null);
  useEffect(() => {
    function onDoc(e: MouseEvent) {
      if (!ref.current) return;
      if (!ref.current.contains(e.target as Node)) handler();
    }
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, [handler]);
  return ref;
}

/* small helper */
const joinLabels = (arr?: string[]) => (arr && arr.length ? arr.join(", ") : "All");

/* Icon badge for white background (subtle gradient + animated) */
function IconBadge({ children }: { children: React.ReactNode }) {
  return (
    <motion.span
      initial={{ scale: 1 }}
      whileHover={{ scale: 1.06, rotate: -6 }}
      className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-gradient-to-tr from-indigo-50 to-emerald-50 text-indigo-600 shadow-sm"
    >
      {children}
    </motion.span>
  );
}

export default function FiltersBar({
  filters,
  setFilters,
  categories = DEFAULT_CATEGORIES,
  priceTiers = DEFAULT_PRICE_TIERS,
  debounceDelay = 280,
  className = "",
  onChange,
}: FiltersBarProps) {
  // local search for debounce
  const [localSearch, setLocalSearch] = useState(filters.search ?? "");
  const debouncedSearch = useDebouncedValue(localSearch, debounceDelay);

  // dropdown state
  const [catOpen, setCatOpen] = useState(false);
  const catRef = useClickOutside<HTMLDivElement>(() => setCatOpen(false));

  // sort dropdown
  const [sortOpen, setSortOpen] = useState(false);
  const sortRef = useClickOutside<HTMLDivElement>(() => setSortOpen(false));

  // sync debounced search to filters
  useEffect(() => {
    setFilters((prev) => {
      const next = { ...prev, search: debouncedSearch };
      onChange?.(next);
      return next;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearch]);

  // toggles and helpers
  const toggleCategory = useCallback(
    (c: string) =>
      setFilters((prev) => {
        const exists = prev.category.includes(c);
        const nextCats = exists ? prev.category.filter((x) => x !== c) : [...prev.category, c];
        const next = { ...prev, category: nextCats };
        onChange?.(next);
        return next;
      }),
    [setFilters, onChange]
  );

  const togglePrice = useCallback(
    (p: string) =>
      setFilters((prev) => {
        const exists = prev.price.includes(p);
        const nextPrice = exists ? prev.price.filter((x) => x !== p) : [...prev.price, p];
        const next = { ...prev, price: nextPrice };
        onChange?.(next);
        return next;
      }),
    [setFilters, onChange]
  );

  const toggleFlag = useCallback(
    (key: "favoritesOnly" | "availableNow") =>
      setFilters((prev) => {
        const next = { ...prev, [key]: !prev[key] };
        onChange?.(next);
        return next;
      }),
    [setFilters, onChange]
  );

  const setSort = useCallback(
    (s: Filters["sortBy"]) =>
      setFilters((prev) => {
        const next = { ...prev, sortBy: s };
        onChange?.(next);
        return next;
      }),
    [setFilters, onChange]
  );

  const clearAll = useCallback(() => {
    const reset: Filters = { search: "", category: [], price: [], favoritesOnly: false, availableNow: false, sortBy: "relevance" };
    setLocalSearch("");
    setFilters(reset);
    onChange?.(reset);
  }, [setFilters, onChange]);

  const removeApplied = useCallback(
    (type: "category" | "price", value: string) => {
      setFilters((prev) => {
        const next = {
          ...prev,
          [type]: (prev[type] as string[]).filter((x) => x !== value),
        };
        onChange?.(next);
        return next;
      });
    },
    [setFilters, onChange]
  );

  // derived labels
  const catsLabel = useMemo(() => joinLabels(filters.category), [filters.category]);
  const pricesLabel = useMemo(() => joinLabels(filters.price), [filters.price]);

  return (
    <div
      className={`w-full bg-white border border-slate-100 p-4 md:p-5 rounded-2xl shadow-sm flex flex-col md:flex-row gap-4 items-start md:items-center justify-between ${className}`}
      aria-label="Filters"
    >
      {/* Left: Search + Clear */}
      <div className="flex-1 flex items-center gap-3 min-w-0">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            aria-label="Search meals"
            placeholder="Search meals, e.g. 'pasta', 'vegan'..."
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            className="w-full bg-slate-50 border border-slate-100 text-slate-800 placeholder:text-slate-400 pl-10 pr-10 py-3 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300"
          />
          <AnimatePresence>
            {localSearch ? (
              <motion.button
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                onClick={() => setLocalSearch("")}
                aria-label="Clear search"
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-md bg-white hover:bg-slate-100 transition shadow-sm"
              >
                <X className="w-4 h-4 text-slate-500" />
              </motion.button>
            ) : null}
          </AnimatePresence>
        </div>

        <button
          onClick={clearAll}
          className="hidden md:inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-50 text-slate-700 hover:bg-slate-100 transition"
          title="Clear all filters"
        >
          <RefreshCw className="w-4 h-4 text-slate-600" />
          Clear
        </button>
      </div>

      {/* Middle: Category dropdown + Price chips */}
      <div className="flex flex-wrap items-center gap-3">
        {/* Category dropdown */}
        <div ref={catRef} className="relative">
          <button
            aria-haspopup="listbox"
            aria-expanded={catOpen}
            onClick={() => setCatOpen((v) => !v)}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white border border-slate-100 text-slate-800 hover:shadow-sm transition focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300"
            title="Select categories"
          >
            <IconBadge>
              <Filter className="w-4 h-4" />
            </IconBadge>

            <div className="text-sm">{catsLabel}</div>
            <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${catOpen ? "rotate-180" : ""}`} />
          </button>

          <AnimatePresence>
            {catOpen && (
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                role="listbox"
                aria-label="Category selector"
                className="absolute mt-2 left-0 w-72 max-h-64 overflow-auto bg-white border border-slate-100 rounded-xl shadow-lg p-3 z-50"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="text-xs text-slate-500">Categories</div>
                  <button
                    onClick={() => {
                      const allSelected = categories.every((c) => filters.category.includes(c));
                      setFilters((prev) => {
                        const next = { ...prev, category: allSelected ? [] : [...categories] };
                        onChange?.(next);
                        return next;
                      });
                    }}
                    className="text-xs text-indigo-600 hover:underline"
                  >
                    Toggle all
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-2">
                  {categories.map((c) => {
                    const checked = filters.category.includes(c);
                    return (
                      <button
                        key={c}
                        role="option"
                        aria-selected={checked}
                        onClick={() => toggleCategory(c)}
                        className={`w-full flex items-center gap-3 px-3 py-2 rounded-md transition ${
                          checked ? "bg-indigo-50 ring-1 ring-indigo-200" : "hover:bg-slate-50"
                        }`}
                      >
                        <div
                          className={`w-6 h-6 rounded-sm flex items-center justify-center ${
                            checked ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-500"
                          }`}
                        >
                          {checked ? <Check className="w-3 h-3" /> : <Tag className="w-3 h-3" />}
                        </div>

                        <div className="flex-1 text-left text-sm text-slate-800">{c}</div>
                        <div className="text-xs text-slate-400">›</div>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Price chips */}
        <div className="flex items-center gap-2">
          {priceTiers.map((t) => {
            const active = filters.price.includes(t);
            return (
              <button
                key={t}
                onClick={() => togglePrice(t)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition ${
                  active
                    ? "bg-gradient-to-tr from-indigo-600 to-emerald-400 text-white shadow-md"
                    : "bg-white border border-slate-100 text-slate-700 hover:bg-slate-50"
                }`}
                aria-pressed={active}
                title={`Price ${t}`}
              >
                <span className="inline-flex items-center gap-2">
                  <DollarSign className={active ? "w-4 h-4 text-white" : "w-4 h-4 text-slate-500"} />
                  {t}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right: Quick toggles + applied filters */}
      <div className="flex items-center gap-3">
        {/* quick flags */}
        <button
          onClick={() => toggleFlag("availableNow")}
          className={`px-3 py-2 rounded-lg text-sm transition border ${
            filters.availableNow ? "bg-emerald-50 border-emerald-200 text-emerald-700" : "bg-white border-slate-100 text-slate-700 hover:bg-slate-50"
          }`}
          title="Available now"
        >
          <span className="inline-flex items-center gap-2"><Clock className="w-4 h-4" /> Now</span>
        </button>

        <button
          onClick={() => toggleFlag("favoritesOnly")}
          className={`px-3 py-2 rounded-lg text-sm transition border ${
            filters.favoritesOnly ? "bg-rose-50 border-rose-200 text-rose-700" : "bg-white border-slate-100 text-slate-700 hover:bg-slate-50"
          }`}
          title="Favorites only"
        >
          <span className="inline-flex items-center gap-2"><Heart className="w-4 h-4" />Favs</span>
        </button>

        {/* Sort dropdown */}
        <div ref={sortRef} className="relative">
          <button
            onClick={() => setSortOpen((v) => !v)}
            className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white border border-slate-100 text-slate-700 hover:shadow-sm transition"
            title="Sort"
            aria-haspopup="listbox"
            aria-expanded={sortOpen}
          >
            <IconBadge><Star className="w-4 h-4" /></IconBadge>
            <span className="text-sm capitalize">{filters.sortBy ?? "relevance"}</span>
            <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${sortOpen ? "rotate-180" : ""}`} />
          </button>

          <AnimatePresence>
            {sortOpen && (
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                className="absolute mt-2 right-0 w-56 bg-white border border-slate-100 rounded-xl shadow-lg p-2 z-50"
                role="listbox"
                aria-label="Sort options"
              >
                {[
                  { id: "relevance", label: "Relevance" },
                  { id: "rating", label: "Top rated" },
                  { id: "price-low", label: "Price: Low to High" },
                  { id: "price-high", label: "Price: High to Low" },
                  { id: "newest", label: "Newest" },
                ].map((s) => (
                  <button
                    key={s.id}
                    onClick={() => {
                        setSort(s.id as Filters["sortBy"]);
                        setSortOpen(false);
                    }}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all
                                ${
                                    filters.sortBy === s.id
                                    ? "bg-indigo-600 text-white shadow-sm ring-1 ring-indigo-300"
                                    : "text-slate-700 hover:bg-slate-100 hover:text-indigo-600"
                                }`}
                    >
                    {s.label}
                  </button>

                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Applied filters row (wraps under on small screens) */}
      <div className="w-full md:w-auto mt-3 md:mt-0">
        <div className="flex gap-2 flex-wrap">
          {/* category chips */}
          {filters.category.map((c) => (
            <motion.button
              key={`chip-cat-${c}`}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-50 text-indigo-700 text-sm shadow-sm"
            >
              <Tag className="w-4 h-4" />
              <span>{c}</span>
              <button
                onClick={() => removeApplied("category", c)}
                aria-label={`Remove ${c}`}
                className="ml-1 p-1 rounded-full hover:bg-indigo-100 transition"
                title="Remove"
              >
                <X className="w-3 h-3" />
              </button>
            </motion.button>
          ))}

          {/* price chips */}
          {filters.price.map((p) => (
            <motion.button
              key={`chip-price-${p}`}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-700 text-sm shadow-sm"
            >
              <DollarSign className="w-4 h-4" />
              <span>{p}</span>
              <button
                onClick={() => removeApplied("price", p)}
                aria-label={`Remove ${p}`}
                className="ml-1 p-1 rounded-full hover:bg-emerald-100 transition"
                title="Remove"
              >
                <X className="w-3 h-3" />
              </button>
            </motion.button>
          ))}

          {/* flags */}
          {filters.availableNow && (
            <motion.span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100 text-slate-700 text-sm shadow-sm">
              <Clock className="w-4 h-4" /> Now
              <button onClick={() => toggleFlag("availableNow")} className="ml-1 p-1 rounded-full hover:bg-slate-200 transition" title="Remove">
                <X className="w-3 h-3" />
              </button>
            </motion.span>
          )}

          {filters.favoritesOnly && (
            <motion.span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-rose-50 text-rose-700 text-sm shadow-sm">
              <Heart className="w-4 h-4" /> Favs
              <button onClick={() => toggleFlag("favoritesOnly")} className="ml-1 p-1 rounded-full hover:bg-rose-100 transition" title="Remove">
                <X className="w-3 h-3" />
              </button>
            </motion.span>
          )}

          {/* if no applied filters show "All filters" */}
          {filters.category.length === 0 && filters.price.length === 0 && !filters.availableNow && !filters.favoritesOnly && (
            <span className="text-sm text-slate-400">Showing all</span>
          )}
        </div>
      </div>
    </div>
  );
}