import { Link } from "react-router-dom";

function formatPrice(listing) {
  const formatted = listing.price.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  });
  return listing.listingType === "rent" ? `${formatted}/mo` : formatted;
}

export default function ListingCard({ listing }) {
  return (
    <Link
      to={`/listing/${listing.id}`}
      className="group block overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-slate-200 transition hover:shadow-md"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-200">
        <img
          src={listing.images[0]}
          alt={listing.address}
          loading="lazy"
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-md bg-white/95 px-2 py-1 text-xs font-semibold text-slate-700">
          {listing.status}
        </span>
        <span className="absolute right-3 top-3 rounded-md bg-brand-600 px-2 py-1 text-xs font-semibold capitalize text-white">
          For {listing.listingType}
        </span>
      </div>

      <div className="p-4">
        <p className="text-lg font-bold text-slate-900">{formatPrice(listing)}</p>
        <p className="mt-1 truncate text-sm font-medium text-slate-700">{listing.address}</p>
        <p className="truncate text-sm text-slate-500">
          {listing.city}, {listing.state} {listing.zip}
        </p>

        <div className="mt-3 flex items-center gap-4 text-sm text-slate-600">
          <span>{listing.beds} bd</span>
          <span>{listing.baths} ba</span>
          <span>{listing.sqft.toLocaleString()} sqft</span>
        </div>
        <p className="mt-2 text-xs font-medium uppercase tracking-wide text-brand-600">
          {listing.type} &middot; {listing.neighborhood}
        </p>
      </div>
    </Link>
  );
}
