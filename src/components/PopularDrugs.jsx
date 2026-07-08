import React from "react";

const drugs = [
  {
    name: "Paracetamol",
    category: "Analgesic",
    use: "Pain relief and fever reduction",
  },
  {
    name: "Amoxicillin",
    category: "Antibiotic",
    use: "Treatment of bacterial infections",
  },
  {
    name: "Metformin",
    category: "Antidiabetic",
    use: "Management of type 2 diabetes",
  },
  {
    name: "Amlodipine",
    category: "Calcium Channel Blocker",
    use: "Treatment of hypertension",
  },
  {
    name: "Insulin",
    category: "Hormone",
    use: "Blood glucose control",
  },
  {
    name: "Omeprazole",
    category: "Proton Pump Inhibitor",
    use: "Treatment of gastric ulcers and GERD",
  },
];

const PopularDrugs = () => {
  return (
    <section className="bg-slate-950 px-6 py-20">
      <div className="mx-auto max-w-7xl">

        <div className="mb-12 text-center">
          <h2 className="text-4xl font-bold text-white">
            Popular Medications
          </h2>

          <p className="mt-3 text-slate-400">
            Frequently searched medications in the NurseRidge Drug Library.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

          {drugs.map((drug) => (
            <div
              key={drug.name}
              className="rounded-2xl border border-slate-800 bg-slate-900 p-6 transition hover:-translate-y-2 hover:border-blue-500"
            >
              <span className="inline-block rounded-full bg-blue-600/20 px-3 py-1 text-sm text-blue-400">
                {drug.category}
              </span>

              <h3 className="mt-5 text-2xl font-bold text-white">
                {drug.name}
              </h3>

              <p className="mt-4 text-slate-400">
                {drug.use}
              </p>

              <button className="mt-8 w-full rounded-xl bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700">
                View Drug →
              </button>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default PopularDrugs;