import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { propertyTypes } from "../data/listings";

export default function PropertySearchBar({ initial = {}, compact = false }) {
  const navigate = useNavigate();
  const [listingType, setListingType] = useState(initial.listingType || "buy");
  const [location, setLocation] = useState(initial.location || "");
  const [beds, setBeds] = useState(initial.beds || "any");
  const [baths, setBaths] = useState(initial.baths || "any");
  const [type, setType] = useState(initial.type || "any");

  function handleSubmit(e) {
    e.preventDefault();
    const params = new URLSearchParams();
    params.set("listingType", listingType);
    if (location) params.set("location", location);
    if (beds !== "any") params.set("beds", beds);
    if (baths !== "any") params.set("baths", baths);
    if (type !== "any") params.set("type", type);
    navigate(`/search?${params.toString()}`);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`w-full rounded-xl bg-white shadow-lg ${compact ? "p-3" : "p-4 sm:p-6"}`}
    >
      <div className="mb-4 flex gap-2">
        {["buy", "rent"].map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => setListingType(option)}
            className={`rounded-md px-4 py-1.5 text-sm font-semibold capitalize transition ${
              listingType === option
                ? "bg-brand-600 text-white"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            {option}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <input
          type="text"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          placeholder="City, neighborhood, ZIP, or MLS#"
          className="rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500 lg:col-span-2"
        />

        <select
          value={beds}
          onChange={(e) => setBeds(e.target.value)}
          className="rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
        >
          <option value="any">Any Beds</option>
          {[1, 2, 3, 4, 5].map((n) => (
            <option key={n} value={n}>{n}+ beds</option>
          ))}
        </select>

        <select
          value={baths}
          onChange={(e) => setBaths(e.target.value)}
          className="rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
        >
          <option value="any">Any Baths</option>
          {[1, 2, 3, 4].map((n) => (
            <option key={n} value={n}>{n}+ baths</option>
          ))}
        </select>

        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
        >
          <option value="any">Any Type</option>
          {propertyTypes.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
      </div>

      <button
        type="submit"
        className="mt-4 w-full rounded-md bg-brand-600 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-700 sm:w-auto sm:px-8"
      >
        Search Homes
      </button>
    </form>
  );
}
