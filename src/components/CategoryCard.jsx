import {
  Pill,
  ShieldPlus,
  Bug,
  HeartPulse,
  Heart,
  Droplets,
  Syringe,
  Brain,
  Moon,
  Wind,
  Baby,
  Radiation,
  FlaskConical,
  UtensilsCrossed,
  Bone,
  TestTube,
  Waves,
  Zap,
  Eye,
  Ear,
  Sparkles,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const categories = [
  {
    title: "Analgesics",
    slug: "analgesics",
    icon: Pill,
    color: "text-orange-400",
  },
  {
    title: "Antibiotics",
    slug: "antibiotics",
    icon: ShieldPlus,
    color: "text-green-400",
  },
  {
    title: "Antimalarials",
    slug: "antimalarials",
    icon: Bug,
    color: "text-lime-400",
  },
  {
    title: "Antiemetics",
    slug: "antiemetics",
    icon: Pill,
    color: "text-yellow-400",
  },
  {
    title: "Antivirals",
    slug: "antivirals",
    icon: ShieldPlus,
    color: "text-cyan-400",
  },
  {
    title: "Antifungals",
    slug: "antifungals",
    icon: Sparkles,
    color: "text-pink-400",
  },
  {
    title: "Anthelmintics",
    slug: "anthelmintics",
    icon: Bug,
    color: "text-emerald-400",
  },
  {
    title: "Antihypertensives",
    slug: "antihypertensives",
    icon: HeartPulse,
    color: "text-red-400",
  },
  {
    title: "Cardiovascular Drugs",
    slug: "cardiovascular-drugs",
    icon: Heart,
    color: "text-rose-400",
  },
  {
    title: "Anticoagulants & Thrombolytics",
    slug: "anticoagulants-and-thrombolytics",
    icon: Droplets,
    color: "text-red-300",
  },
  {
    title: "Antidiabetics",
    slug: "antidiabetics",
    icon: Syringe,
    color: "text-sky-400",
  },
  {
    title: "CNS Drugs",
    slug: "cns-drugs",
    icon: Brain,
    color: "text-purple-400",
  },
  {
    title: "Sedatives & Hypnotics",
    slug: "sedatives-and-hypnotics",
    icon: Moon,
    color: "text-indigo-400",
  },
  {
    title: "Respiratory Drugs",
    slug: "respiratory-drugs",
    icon: Wind,
    color: "text-blue-400",
  },
  {
    title: "Obstetric & Gynecologic Drugs",
    slug: "obstetric-and-gynecologic-drugs",
    icon: Baby,
    color: "text-fuchsia-400",
  },
  {
    title: "Pediatric Medications",
    slug: "pediatric-medications",
    icon: Baby,
    color: "text-pink-300",
  },
  {
    title: "Chemotherapy & Immunotherapy",
    slug: "chemotherapy-and-immunotherapy",
    icon: Radiation,
    color: "text-violet-400",
  },
  {
    title: "Vaccines & Immunoglobulins",
    slug: "vaccines-and-immunoglobulins",
    icon: FlaskConical,
    color: "text-teal-400",
  },
  {
    title: "Gastrointestinal Drugs",
    slug: "gastrointestinal-drugs",
    icon: UtensilsCrossed,
    color: "text-amber-400",
  },
  {
    title: "Musculoskeletal Drugs",
    slug: "musculoskeletal-drugs",
    icon: Bone,
    color: "text-stone-400",
  },
  {
    title: "Endocrine Drugs",
    slug: "endocrine-drugs",
    icon: TestTube,
    color: "text-cyan-300",
  },
  {
    title: "Diuretics",
    slug: "diuretics",
    icon: Waves,
    color: "text-blue-300",
  },
  {
    title: "Electrolytes & IV Fluids",
    slug: "electrolytes-and-iv-fluids",
    icon: Zap,
    color: "text-yellow-300",
  },
  {
    title: "Ophthalmic Drugs",
    slug: "ophthalmic-drugs",
    icon: Eye,
    color: "text-sky-500",
  },
  {
    title: "Otic Drugs",
    slug: "otic-drugs",
    icon: Ear,
    color: "text-orange-300",
  },
  {
    title: "Dermatologic Drugs",
    slug: "dermatologic-drugs",
    icon: Sparkles,
    color: "text-green-300",
  },
];

const CategoryCard = () => {
  const navigate = useNavigate();
  return (
    <section className="px-6 py-20 ">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white">Browse by Category</h2>

          <p className="mt-3 text-slate-400">
            Explore medications organized by therapeutic class.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <button
                key={category.title}
                onClick={() => navigate(`/drugs/${category.slug}`)}
                className="group rounded-2xl border border-slate-200 bg-white p-8 text-left shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 hover:shadow-xl"
              >
                <Icon className={`${category.color} mb-5`} size={42} />

                <h3 className="text-2xl font-semibold text-slate-700">
                  {category.title}
                </h3>

                <p className="mt-3 text-slate-400">
                  View medications in this category.
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CategoryCard;
