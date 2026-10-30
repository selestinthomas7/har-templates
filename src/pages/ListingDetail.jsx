import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getAgentById, getListingById } from "../data/listings";

function formatCurrency(value) {
  return value.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  });
}

export default function ListingDetail() {
  const { id } = useParams();
  const listing = getListingById(id);
  const agent = listing ? getAgentById(listing.agentId) : null;
  const [activeImage, setActiveImage] = useState(0);

  const [downPaymentPct, setDownPaymentPct] = useState(20);
  const [rate, setRate] = useState(6.5);
  const [termYears, setTermYears] = useState(30);

  const monthlyPayment = useMemo(() => {
    if (!listing) return 0;
    const principal = listing.price * (1 - downPaymentPct / 100);
    const monthlyRate = rate / 100 / 12;
    const numPayments = termYears * 12;
    if (monthlyRate === 0) return principal / numPayments;
    return (
      (principal * monthlyRate * Math.pow(1 + monthlyRate, numPayments)) /
      (Math.pow(1 + monthlyRate, numPayments) - 1)
    );
  }, [listing, downPaymentPct, rate, termYears]);

  if (!listing) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-slate-900">Listing not found</h1>
        <Link to="/search" className="mt-4 inline-block text-brand-600 hover:text-brand-700">
          &larr; Back to search
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Link to="/search" className="mb-4 inline-flex items-center text-sm font-medium text-brand-600 hover:text-brand-700">
        &larr; Back to results
      </Link>

      <div className="mb-6">
        <div className="aspect-[16/9] overflow-hidden rounded-xl bg-slate-200">
          <img
            src={listing.images[activeImage]}
            alt={`${listing.address} photo ${activeImage + 1}`}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-6">
          {listing.images.map((img, i) => (
            <button
              key={img}
              type="button"
              onClick={() => setActiveImage(i)}
              className={`aspect-[4/3] overflow-hidden rounded-md ring-2 transition ${
                activeImage === i ? "ring-brand-600" : "ring-transparent"
              }`}
            >
              <img src={img} alt="" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_340px]">
        <div>
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
                {formatCurrency(listing.price)}
                {listing.listingType === "rent" && <span className="text-lg font-medium text-slate-500">/mo</span>}
              </h1>
              <p className="mt-1 text-slate-600">
                {listing.address}, {listing.city}, {listing.state} {listing.zip}
              </p>
            </div>
            <span className="rounded-md bg-brand-50 px-3 py-1 text-sm font-semibold text-brand-700">
              {listing.status}
            </span>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4 rounded-xl bg-white p-4 shadow-sm ring-1 ring-slate-200 sm:grid-cols-4">
            <Spec label="Beds" value={listing.beds} />
            <Spec label="Baths" value={listing.baths} />
            <Spec label="Sqft" value={listing.sqft.toLocaleString()} />
            <Spec label="Year Built" value={listing.yearBuilt} />
          </div>

          <section className="mt-8">
            <h2 className="mb-2 text-lg font-bold text-slate-900">Description</h2>
            <p className="leading-relaxed text-slate-600">{listing.description}</p>
          </section>

          <section className="mt-8">
            <h2 className="mb-3 text-lg font-bold text-slate-900">Amenities</h2>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 sm:grid-cols-3">
              {listing.amenities.map((amenity) => (
                <li key={amenity} className="flex items-center gap-2 text-sm text-slate-600">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
                  {amenity}
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-8 rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <h2 className="mb-4 text-lg font-bold text-slate-900">Mortgage Estimate</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-600">Down Payment (%)</label>
                <input
                  type="number"
                  value={downPaymentPct}
                  min={0}
                  max={100}
                  onChange={(e) => setDownPaymentPct(Number(e.target.value))}
                  className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-600">Interest Rate (%)</label>
                <input
                  type="number"
                  step="0.1"
                  value={rate}
                  onChange={(e) => setRate(Number(e.target.value))}
                  className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-600">Term (years)</label>
                <select
                  value={termYears}
                  onChange={(e) => setTermYears(Number(e.target.value))}
                  className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
                >
                  {[15, 20, 30].map((y) => (
                    <option key={y} value={y}>{y} years</option>
                  ))}
                </select>
              </div>
            </div>
            <p className="mt-4 text-sm text-slate-600">
              Estimated monthly payment:{" "}
              <span className="text-xl font-bold text-brand-700">
                {formatCurrency(Math.round(monthlyPayment))}
              </span>
            </p>
            <Link
              to="/mortgage-calculator"
              className="mt-2 inline-block text-xs font-semibold text-brand-600 hover:text-brand-700"
            >
              Open full mortgage calculator &rarr;
            </Link>
          </section>
        </div>

        {agent && (
          <aside className="h-fit rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-200 lg:sticky lg:top-20">
            <h2 className="mb-4 text-sm font-bold uppercase tracking-wide text-slate-500">
              Listing Agent
            </h2>
            <div className="flex items-center gap-3">
              <img
                src={agent.photo}
                alt={agent.name}
                className="h-16 w-16 rounded-full object-cover"
              />
              <div>
                <Link to={`/agents/${agent.id}`} className="font-bold text-slate-900 hover:text-brand-600">
                  {agent.name}
                </Link>
                <p className="text-sm text-slate-500">{agent.title}</p>
              </div>
            </div>

            <div className="mt-4 space-y-1 text-sm text-slate-600">
              <p>{agent.phone}</p>
              <p className="truncate">{agent.email}</p>
            </div>

            <form
              className="mt-4 space-y-2"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="text"
                placeholder="Your name"
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
              />
              <input
                type="email"
                placeholder="Your email"
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
              />
              <textarea
                rows={3}
                placeholder={`I'm interested in ${listing.address}`}
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
              />
              <button
                type="submit"
                className="w-full rounded-md bg-brand-600 py-2 text-sm font-semibold text-white hover:bg-brand-700"
              >
                Contact Agent
              </button>
            </form>
          </aside>
        )}
      </div>
    </div>
  );
}

function Spec({ label, value }) {
  return (
    <div className="text-center">
      <p className="text-xl font-bold text-slate-900">{value}</p>
      <p className="text-xs uppercase tracking-wide text-slate-500">{label}</p>
    </div>
  );
}
