const Footer = () => {
  return (
    <footer className="border-t border-slate-800 bg-slate-950 text-slate-400">
      <div className="mx-auto max-w-7xl px-6 py-12">

        <div className="grid gap-10 md:grid-cols-3">

          {/* Brand */}
          <div>
            <h2 className="text-2xl font-bold text-white">
              NurseRidge Drug Library
            </h2>

            <p className="mt-4 leading-7">
              Trusted nursing-focused drug information including
              indications, dosages, contraindications, side effects,
              nursing considerations, and patient education.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-lg font-semibold text-white">
              Quick Links
            </h3>

            <ul className="space-y-3">
              <li>
                <a href="#" className="hover:text-blue-400 transition">
                  Home
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-blue-400 transition">
                  Drug Categories
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-blue-400 transition">
                  Popular Drugs
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-blue-400 transition">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Disclaimer */}
          <div>
            <h3 className="mb-4 text-lg font-semibold text-white">
              Medical Disclaimer
            </h3>

            <p className="leading-7">
              This website is for educational purposes only and should
              not replace professional medical advice, diagnosis, or
              treatment. Always consult qualified healthcare
              professionals before making clinical decisions.
            </p>
          </div>

        </div>

        <div className="mt-10 border-t border-slate-800 pt-6 text-center text-sm">
          © {new Date().getFullYear()} NurseRidge Drug Library. All rights
          reserved.
        </div>

      </div>
    </footer>
  );
};

export default Footer;