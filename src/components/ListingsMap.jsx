import { useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { MapContainer, Marker, Popup, TileLayer, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

const HOUSTON_CENTER = [29.76, -95.37];

function formatShortPrice(listing) {
  const { price, listingType } = listing;
  const formatted =
    price >= 1000000 ? `$${(price / 1000000).toFixed(1)}M` : `$${Math.round(price / 1000)}K`;
  return listingType === "rent" ? `${formatted}/mo` : formatted;
}

function priceIcon(listing) {
  return L.divIcon({
    html: `<div class="rounded-full bg-brand-600 px-2 py-1 text-xs font-bold text-white shadow-md ring-2 ring-white whitespace-nowrap">${formatShortPrice(
      listing
    )}</div>`,
    className: "border-0 bg-transparent",
    iconAnchor: [20, 14],
  });
}

function FitBounds({ listings }) {
  const map = useMap();
  useEffect(() => {
    if (listings.length === 0) return;
    const bounds = L.latLngBounds(listings.map((l) => [l.latitude, l.longitude]));
    map.fitBounds(bounds, { padding: [40, 40], maxZoom: 13 });
  }, [listings, map]);
  return null;
}

export default function ListingsMap({ listings }) {
  const center = useMemo(() => {
    if (listings.length === 0) return HOUSTON_CENTER;
    const avgLat = listings.reduce((sum, l) => sum + l.latitude, 0) / listings.length;
    const avgLng = listings.reduce((sum, l) => sum + l.longitude, 0) / listings.length;
    return [avgLat, avgLng];
  }, [listings]);

  return (
    <div className="mb-6 h-80 w-full overflow-hidden rounded-xl shadow-sm ring-1 ring-slate-200 sm:h-[26rem]">
      <MapContainer
        center={center}
        zoom={11}
        scrollWheelZoom={false}
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <FitBounds listings={listings} />
        {listings.map((listing) => (
          <Marker
            key={listing.id}
            position={[listing.latitude, listing.longitude]}
            icon={priceIcon(listing)}
          >
            <Popup autoPanPadding={[20, 20]}>
              <div className="w-40">
                <img
                  src={listing.images[0]}
                  alt={listing.address}
                  className="mb-1.5 h-16 w-full rounded object-cover"
                />
                <p className="text-sm font-bold text-slate-900">{formatShortPrice(listing)}</p>
                <p className="truncate text-xs text-slate-600">{listing.address}</p>
                <p className="text-xs text-slate-500">
                  {listing.beds} bd &middot; {listing.baths} ba
                </p>
                <Link
                  to={`/listing/${listing.id}`}
                  className="mt-1 inline-block text-xs font-semibold text-brand-600 hover:text-brand-700"
                >
                  View Listing &rarr;
                </Link>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
