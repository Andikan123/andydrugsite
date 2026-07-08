import React from "react";

const Hero = () => {
  return (
    <section className="relative overflow-hidden py-10 mt-10">
      {/* Glow */}
      <div className="absolute -top-32 right-0 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl"></div>

      <div className="relative mx-auto flex min-h-[75vh] max-w-7xl items-center px-6 lg:px-12">
        <div className="max-w-3xl">

          <span className="inline-block rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-sm text-blue-300">
            💊 NurseRidge Drug Library
          </span>

          <h1 className="mt-6 text-5xl font-bold leading-tight md:text-7xl">
            Trusted Drug
            <span className="text-blue-500"> Information</span>
            <br />
            For Every Nurse.
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-500">
            Search medications instantly and access nursing
            considerations, indications, contraindications,
            dosages, side effects, and patient education—
            all in one place.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <button className="rounded-xl bg-blue-600 px-7 py-3 font-semibold transition hover:bg-blue-700">
              Browse Drugs
            </button>

            <button className="rounded-xl border border-slate-700 px-7 py-3 font-semibold transition hover:border-blue-500 hover:text-blue-400">
              Learn More
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;