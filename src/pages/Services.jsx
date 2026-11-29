import { Link, useSearchParams } from "react-router-dom";
import ProviderCard from "../components/ProviderCard";
import {
  getCategoryBySlug,
  getProvidersByCategory,
  serviceCategories,
} from "../data/services";

export default function Services() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeSlug = searchParams.get("category") || "";
  const activeCategory = activeSlug ? getCategoryBySlug(activeSlug) : null;

  function selectCategory(slug) {
    if (slug) {
      setSearchParams({ category: slug });
    } else {
      setSearchParams({});
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 max-w-3xl">
        <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
          Home Services &amp; Experts
        </h1>
        <p className="mt-2 text-slate-600">
          Find trusted architects, contractors, plumbers, electricians, and other
          construction &amp; home-service professionals in your area. Browse by
          category or view everyone at once.
        </p>
      </div>

      <div className="mb-8 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => selectCategory("")}
          className={`rounded-full px-4 py-1.5 text-sm font-semibold transition ${
            activeSlug === ""
              ? "bg-brand-600 text-white"
              : "bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50"
          }`}
        >
          All Services
        </button>
        {serviceCategories.map((category) => (
          <button
            key={category.slug}
            type="button"
            onClick={() => selectCategory(category.slug)}
            className={`rounded-full px-4 py-1.5 text-sm font-semibold transition ${
              activeSlug === category.slug
                ? "bg-brand-600 text-white"
                : "bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50"
            }`}
          >
            <span className="mr-1.5">{category.icon}</span>
            {category.label}
          </button>
        ))}
      </div>

      {!activeCategory ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {serviceCategories.map((category) => (
            <button
              key={category.slug}
              type="button"
              onClick={() => selectCategory(category.slug)}
              className="flex items-start gap-4 rounded-xl bg-white p-5 text-left shadow-sm ring-1 ring-slate-200 transition hover:shadow-md"
            >
              <span className="text-3xl">{category.icon}</span>
              <div>
                <p className="font-bold text-slate-900">{category.label}</p>
                <p className="mt-1 text-sm text-slate-500">{category.description}</p>
                <p className="mt-2 text-xs font-semibold text-brand-600">
                  {getProvidersByCategory(category.slug).length} professionals &rarr;
                </p>
              </div>
            </button>
          ))}
        </div>
      ) : (
        <div>
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                <span className="mr-2">{activeCategory.icon}</span>
                {activeCategory.label}
              </h2>
              <p className="text-sm text-slate-500">{activeCategory.description}</p>
            </div>
            <Link
              to="/services"
              onClick={() => selectCategory("")}
              className="text-sm font-semibold text-brand-600 hover:text-brand-700"
            >
              &larr; All categories
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {getProvidersByCategory(activeSlug).map((provider) => (
              <ProviderCard key={provider.id} provider={provider} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
