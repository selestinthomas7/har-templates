import { Link, useParams } from "react-router-dom";
import { getAgentById, getListingsByAgent } from "../data/listings";
import ListingCard from "../components/ListingCard";

export default function AgentProfile() {
  const { id } = useParams();
  const agent = getAgentById(id);
  const agentListings = agent ? getListingsByAgent(agent.id) : [];

  if (!agent) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-slate-900">Agent not found</h1>
        <Link to="/search" className="mt-4 inline-block text-brand-600 hover:text-brand-700">
          &larr; Back to search
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-xl font-bold text-slate-900">Find Agents Near You</h1>
        <p className="mt-1 text-sm text-slate-500">
          Browse the map to find agents serving your area in Kerala.
        </p>
        <div className="mt-4 overflow-hidden rounded-xl shadow-sm ring-1 ring-slate-200">
          <iframe
            title="Map of Kerala"
            src="https://www.google.com/maps?q=Kerala,India&output=embed"
            width="100%"
            height="350"
            style={{ border: 0 }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[320px_1fr]">
        <aside className="h-fit rounded-xl bg-white p-6 text-center shadow-sm ring-1 ring-slate-200 lg:sticky lg:top-20 lg:text-left">
          <img
            src={agent.photo}
            alt={agent.name}
            className="mx-auto h-32 w-32 rounded-full object-cover lg:mx-0"
          />
          <h1 className="mt-4 text-xl font-bold text-slate-900">{agent.name}</h1>
          <p className="text-sm text-slate-500">{agent.title}</p>

          <div className="mt-4 flex justify-center gap-6 lg:justify-start">
            <div>
              <p className="text-lg font-bold text-brand-700">{agent.yearsExperience}</p>
              <p className="text-xs text-slate-500">Years</p>
            </div>
            <div>
              <p className="text-lg font-bold text-brand-700">{agent.listingsSold}</p>
              <p className="text-xs text-slate-500">Homes Sold</p>
            </div>
            <div>
              <p className="text-lg font-bold text-brand-700">{agent.rating}</p>
              <p className="text-xs text-slate-500">Rating</p>
            </div>
          </div>

          <div className="mt-5 space-y-1 text-sm text-slate-600">
            <p>{agent.phone}</p>
            <p className="break-all">{agent.email}</p>
          </div>

          <p className="mt-5 text-left text-sm leading-relaxed text-slate-600">{agent.bio}</p>

          <form className="mt-6 space-y-2 text-left" onSubmit={(e) => e.preventDefault()}>
            <h2 className="text-sm font-bold uppercase tracking-wide text-slate-500">
              Contact {agent.name.split(" ")[0]}
            </h2>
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
            <input
              type="tel"
              placeholder="Your phone"
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
            />
            <textarea
              rows={3}
              placeholder="I'd like to schedule a showing..."
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
            />
            <button
              type="submit"
              className="w-full rounded-md bg-brand-600 py-2 text-sm font-semibold text-white hover:bg-brand-700"
            >
              Send Message
            </button>
          </form>
        </aside>

        <div>
          <h2 className="mb-4 text-xl font-bold text-slate-900">
            Active Listings ({agentListings.length})
          </h2>
          {agentListings.length === 0 ? (
            <p className="text-slate-500">This agent has no active listings right now.</p>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {agentListings.map((listing) => (
                <ListingCard key={listing.id} listing={listing} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
