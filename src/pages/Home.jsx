import { Link } from "react-router-dom";
import PropertySearchBar from "../components/PropertySearchBar";
import ListingCard from "../components/ListingCard";
import { listings, neighborhoods } from "../data/listings";

const featured = listings.slice(0, 8);

export default function Home() {
  return (
    <div>
      <section
        className="relative bg-cover bg-center py-20 sm:py-28"
        style={{ backgroundImage: "url('https://picsum.photos/seed/hero-skyline/1600/700')" }}
      >
        <div className="absolute inset-0 bg-slate-900/60" />
        <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <h1 className="text-3xl font-extrabold text-white sm:text-4xl md:text-5xl">
            Find Your Place to Call Home
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-base text-slate-200 sm:text-lg">
            Search thousands of homes for sale and rent, explore neighborhoods, and connect
            with a local agent who knows the market.
          </p>

          <div className="mt-8">
            <PropertySearchBar />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-end justify-between">
          <h2 className="text-2xl font-bold text-slate-900">Featured Listings</h2>
          <Link to="/search" className="text-sm font-semibold text-brand-600 hover:text-brand-700">
            View all listings &rarr;
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((listing) => (
            <ListingCard key={listing.id} listing={listing} />
          ))}
        </div>
      </section>

      <section className="bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-6 text-2xl font-bold text-slate-900">Browse by Neighborhood</h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
            {neighborhoods.map((name, i) => (
              <Link
                key={name}
                to={`/search?neighborhood=${encodeURIComponent(name)}`}
                className="group relative overflow-hidden rounded-lg"
              >
                <img
                  src={`https://picsum.photos/seed/neighborhood${i}/400/280`}
                  alt={name}
                  loading="lazy"
                  className="h-28 w-full object-cover transition duration-300 group-hover:scale-105 sm:h-32"
                />
                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/60 to-transparent p-3">
                  <span className="text-sm font-semibold text-white">{name}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          <Link
            to="/search?listingType=buy"
            className="rounded-xl bg-brand-50 p-6 text-center transition hover:bg-brand-100"
          >
            <p className="text-lg font-bold text-brand-700">Homes for Sale</p>
            <p className="mt-1 text-sm text-slate-600">Browse homes available to buy</p>
          </Link>
          <Link
            to="/search?listingType=rent"
            className="rounded-xl bg-brand-50 p-6 text-center transition hover:bg-brand-100"
          >
            <p className="text-lg font-bold text-brand-700">Homes for Rent</p>
            <p className="mt-1 text-sm text-slate-600">Find your next rental</p>
          </Link>
          <Link
            to="/mortgage-calculator"
            className="rounded-xl bg-brand-50 p-6 text-center transition hover:bg-brand-100"
          >
            <p className="text-lg font-bold text-brand-700">Mortgage Calculator</p>
            <p className="mt-1 text-sm text-slate-600">Estimate your monthly payment</p>
          </Link>
        </div>
      </section>
    </div>
  );
}
