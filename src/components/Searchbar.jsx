import { Search } from "lucide-react";

const SearchBar = () => {
  return (
    <section className="bg-slate-950 px-6 py-12">
      <div className="mx-auto max-w-5xl">

        <div className="mb-8 text-center">
          <h2 className="text-3xl font-bold text-white">
            Search the Drug Library
          </h2>

          <p className="mt-3 text-slate-400">
            Find medications by generic name, brand name, or drug class.
          </p>
        </div>

        <div className="flex overflow-hidden rounded-2xl border border-slate-700 bg-slate-900 shadow-xl">

          <div className="flex items-center px-5 text-slate-400">
            <Search size={22} />
          </div>

          <input
            type="text"
            placeholder="Search for a drug..."
            className="flex-1 bg-transparent px-2 py-5 text-white placeholder:text-slate-500 focus:outline-none"
          />

          <button className="bg-blue-600 px-8 font-semibold text-white transition hover:bg-blue-700">
            Search
          </button>

        </div>

        {/* Popular Searches */}
        <div className="mt-8 flex flex-wrap justify-center gap-3">

          {[
            "Paracetamol",
            "Ibuprofen",
            "Metformin",
            "Insulin",
            "Amoxicillin",
            "Ceftriaxone",
          ].map((drug) => (
            <button
              key={drug}
              className="rounded-full border border-slate-700 px-4 py-2 text-sm text-slate-300 transition hover:border-blue-500 hover:text-blue-400"
            >
              {drug}
            </button>
          ))}

        </div>

      </div>
    </section>
  );
};

export default SearchBar;