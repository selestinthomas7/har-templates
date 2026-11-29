export default function ProviderCard({ provider, categoryLabel }) {
  return (
    <div className="flex flex-col rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
      <div className="flex items-center gap-3">
        <img
          src={provider.photo}
          alt={provider.name}
          className="h-16 w-16 rounded-full object-cover"
        />
        <div className="min-w-0">
          <p className="truncate font-bold text-slate-900">{provider.name}</p>
          <p className="truncate text-sm text-slate-500">{provider.company}</p>
          {categoryLabel && (
            <p className="text-xs font-medium uppercase tracking-wide text-brand-600">
              {categoryLabel}
            </p>
          )}
        </div>
      </div>

      <div className="mt-3 flex items-center gap-3 text-sm text-slate-600">
        <span className="font-semibold text-slate-900">★ {provider.rating}</span>
        <span>({provider.reviewsCount} reviews)</span>
        <span>&middot;</span>
        <span>{provider.yearsExperience} yrs exp.</span>
      </div>

      <p className="mt-3 text-sm leading-relaxed text-slate-600">{provider.bio}</p>

      <p className="mt-3 text-xs text-slate-500">
        Serves {provider.serviceAreas.join(", ")}
      </p>

      <div className="mt-4 space-y-1 text-sm text-slate-600">
        <p>{provider.phone}</p>
        <p className="truncate">{provider.email}</p>
      </div>

      <button
        type="button"
        className="mt-4 w-full rounded-md bg-brand-600 py-2 text-sm font-semibold text-white transition hover:bg-brand-700"
      >
        Request a Quote
      </button>
    </div>
  );
}
