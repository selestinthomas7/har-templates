import { Link } from "react-router-dom";
import { neighborhoods } from "../data/listings";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 py-12 sm:px-6 md:grid-cols-4 lg:px-8">
        <div className="col-span-2 md:col-span-1">
          <div className="mb-3 flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-600 text-sm font-bold text-white">
              N
            </span>
            <span className="text-lg font-bold text-white">Nestwell Homes</span>
          </div>
          <p className="text-sm text-slate-400">
            Find your next home with confidence. Search listings, connect with local agents,
            and estimate your mortgage all in one place.
          </p>
        </div>

        <div>
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-white">Explore</h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/search?listingType=buy" className="hover:text-white">Homes for Sale</Link></li>
            <li><Link to="/search?listingType=rent" className="hover:text-white">Homes for Rent</Link></li>
            <li><Link to="/mortgage-calculator" className="hover:text-white">Mortgage Calculator</Link></li>
            <li><Link to="/agents/1" className="hover:text-white">Find an Agent</Link></li>
            <li><Link to="/services" className="hover:text-white">Home Services</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-white">Popular Neighborhoods</h3>
          <ul className="space-y-2 text-sm">
            {neighborhoods.slice(0, 4).map((name) => (
              <li key={name}>
                <Link to={`/search?neighborhood=${encodeURIComponent(name)}`} className="hover:text-white">
                  {name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-white">Company</h3>
          <ul className="space-y-2 text-sm">
            <li><span className="cursor-default">About Us</span></li>
            <li><span className="cursor-default">Careers</span></li>
            <li><span className="cursor-default">Contact</span></li>
            <li><span className="cursor-default">Privacy Policy</span></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-800 py-6 text-center text-xs text-slate-500">
        &copy; {new Date().getFullYear()} Nestwell Homes. This is a demo template with
        placeholder data for illustration purposes only.
      </div>
    </footer>
  );
}
