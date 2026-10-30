import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import ListingCard from "../components/ListingCard";
import { listings, propertyTypes } from "../data/listings";

const PAGE_SIZE = 9;

export default function SearchResults() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [showMap, setShowMap] = useState(false);
  const [page, setPage] = useState(1);

  const listingType = searchParams.get("listingType") || "buy";
  const neighborhood = searchParams.get("neighborhood") || "";
  const minPrice = searchParams.get("minPrice") || "";
  const maxPrice = searchParams.get("maxPrice") || "";
  const beds = searchParams.get("beds") || "any";
  const baths = searchParams.get("baths") || "any";
  const type = searchParams.get("type") || "any";
  const sort = searchParams.get("sort") || "newest";

  function updateParam(key, value) {
    const next = new URLSearchParams(searchParams);
    if (value === "" || value === "any") {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    setSearchParams(next);
    setPage(1);
  }

  const filtered = useMemo(() => {
    let result = listings.filter((listing) => listing.listingType === listingType);

    if (neighborhood) {
      result = result.filter((listing) => listing.neighborhood === neighborhood);
    }
    if (minPrice) {
      result = result.filter((listing) => listing.price >= Number(minPrice));
    }
    if (maxPrice) {
      result = result.filter((listing) => listing.price <= Number(maxPrice));
    }
    if (beds !== "any") {
      result = result.filter((listing) => listing.beds >= Number(beds));
    }
    if (baths !== "any") {
      result = result.filter((listing) => listing.baths >= Number(baths));
    }
    if (type !== "any") {
      result = result.filter((listing) => listing.type === type);
    }

    const sorted = [...result];
    if (sort === "price-asc") sorted.sort((a, b) => a.price - b.price);
    else if (sort === "price-desc") sorted.sort((a, b) => b.price - a.price);
    else if (sort === "beds") sorted.sort((a, b) => b.beds - a.beds);
    else sorted.sort((a, b) => b.id - a.id);

    return sorted;
  }, [listingType, neighborhood, minPrice, maxPrice, beds, baths, type, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageItems = filtered.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 capitalize">
            Homes for {listingType}
            {neighborhood ? ` in ${neighborhood}` : ""}
          </h1>
          <p className="text-sm text-slate-500">{filtered.length} results</p>
        </div>

        <div className="flex items-center gap-3">
          <select
            value={sort}
            onChange={(e) => updateParam("sort", e.target.value)}
            className="rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
          >
            <option value="newest">Newest</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="beds">Most Bedrooms</option>
          </select>

          <button
            type="button"
            onClick={() => setShowMap((v) => !v)}
            className="rounded-md border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            {showMap ? "Hide Map" : "Show Map"}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[260px_1fr]">
        <aside className="h-fit rounded-xl bg-white p-4 shadow-sm ring-1 ring-slate-200 lg:sticky lg:top-20">
          <h2 className="mb-4 text-sm font-bold uppercase tracking-wide text-slate-500">
            Filters
          </h2>

          <div className="mb-4">
            <label className="mb-1 block text-xs font-semibold text-slate-600">Price Range</label>
            <div className="flex items-center gap-2">
              <input
                type="number"
                placeholder="Min"
                value={minPrice}
                onChange={(e) => updateParam("minPrice", e.target.value)}
                className="w-full rounded-md border border-slate-300 px-2 py-1.5 text-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
              />
              <span className="text-slate-400">-</span>
              <input
                type="number"
                placeholder="Max"
                value={maxPrice}
                onChange={(e) => updateParam("maxPrice", e.target.value)}
                className="w-full rounded-md border border-slate-300 px-2 py-1.5 text-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
              />
            </div>
          </div>

          <div className="mb-4">
            <label className="mb-1 block text-xs font-semibold text-slate-600">Bedrooms</label>
            <select
              value={beds}
              onChange={(e) => updateParam("beds", e.target.value)}
              className="w-full rounded-md border border-slate-300 px-2 py-1.5 text-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
            >
              <option value="any">Any</option>
              {[1, 2, 3, 4, 5].map((n) => (
                <option key={n} value={n}>{n}+</option>
              ))}
            </select>
          </div>

          <div className="mb-4">
            <label className="mb-1 block text-xs font-semibold text-slate-600">Bathrooms</label>
            <select
              value={baths}
              onChange={(e) => updateParam("baths", e.target.value)}
              className="w-full rounded-md border border-slate-300 px-2 py-1.5 text-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
            >
              <option value="any">Any</option>
              {[1, 2, 3, 4].map((n) => (
                <option key={n} value={n}>{n}+</option>
              ))}
            </select>
          </div>

          <div className="mb-2">
            <label className="mb-1 block text-xs font-semibold text-slate-600">Property Type</label>
            <select
              value={type}
              onChange={(e) => updateParam("type", e.target.value)}
              className="w-full rounded-md border border-slate-300 px-2 py-1.5 text-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
            >
              <option value="any">Any</option>
              {propertyTypes.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>

          {neighborhood && (
            <button
              type="button"
              onClick={() => updateParam("neighborhood", "")}
              className="mt-2 text-xs font-semibold text-brand-600 hover:text-brand-700"
            >
              Clear neighborhood: {neighborhood} &times;
            </button>
          )}
        </aside>

        <div>
          {showMap && (
            <div className="mb-6 flex h-64 items-center justify-center rounded-xl bg-slate-200 text-sm font-medium text-slate-500 sm:h-80">
              Map view placeholder
            </div>
          )}

          {pageItems.length === 0 ? (
            <div className="rounded-xl bg-white p-12 text-center text-slate-500 shadow-sm ring-1 ring-slate-200">
              No listings match your filters. Try adjusting your search.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {pageItems.map((listing) => (
                <ListingCard key={listing.id} listing={listing} />
              ))}
            </div>
          )}

          {totalPages > 1 && (
            <div className="mt-8 flex items-center justify-center gap-2">
              <button
                type="button"
                disabled={currentPage === 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="rounded-md border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700 disabled:opacity-40"
              >
                Previous
              </button>
              {Array.from({ length: totalPages }).map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setPage(i + 1)}
                  className={`h-9 w-9 rounded-md text-sm font-medium ${
                    currentPage === i + 1
                      ? "bg-brand-600 text-white"
                      : "border border-slate-300 text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  {i + 1}
                </button>
              ))}
              <button
                type="button"
                disabled={currentPage === totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="rounded-md border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700 disabled:opacity-40"
              >
                Next
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
