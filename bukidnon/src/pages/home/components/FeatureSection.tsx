import featFincaBg from "@/assets/feat-bg-finca-de-garces.png";
import featFincaBeans from "@/assets/feat-finca-beans.jpg";
import featFincaMountain from "@/assets/feat-finca-mountain.jpg";
import featFincaWorker from "@/assets/feat-finca-worker.jpg";

const farmStats = [
  { value: "1,200", label: "MASL Altitude", icon: "ri-landscape-line" },
  { value: "1952", label: "Est. Year", icon: "ri-history-line" },
  { value: "Arabica", label: "Variety", icon: "ri-leaf-line" },
];

export default function FeatureSection() {
  return (
    <section
      id="feature-section"
      className="relative overflow-hidden bg-[#1a4c2a] py-24"
    >
      {/* Background texture */}
      <div className="absolute inset-0 opacity-10">
        <img
          src={featFincaBg}
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover -top-10"
        />
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 md:px-8">
        {/* Section label */}
        <div className="flex items-center space-x-3 mb-12">
          <div className="w-10 h-px bg-orange-400"></div>
          <span className="text-orange-400 text-sm font-bold tracking-widest uppercase">
            Feature Section
          </span>
          <div className="w-10 h-px bg-orange-400"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Content */}
          <div>
            <h2 className="text-2xl sm:text-4xl md:text-6xl font-bold text-white mb-3 leading-tight font-display">
              Welcome to
            </h2>
            <h2 className="text-2xl sm:text-4xl md:text-6xl font-bold text-orange-400 mb-6 leading-tight font-display italic">
              Finca de Garces
            </h2>

            <div className="flex items-center mb-8">
              <div className="w-12 h-px bg-sage-400/50"></div>
              <div className="w-2 h-2 bg-sage-400 rounded-full mx-3"></div>
              <span className="text-sage-300 text-sm tracking-wide">
                Pangantucan, Bukidnon
              </span>
            </div>

            <p className="text-sage-100 text-lg leading-relaxed mb-5">
              In the misty highlands of Bukidnon, where fertile soil and cool
              mountain air meet, the Garces family planted their first coffee
              trees generations ago. What began as a small family farm grew into
              Finca de Garces — a haven of Arabica beans nurtured with patience
              and tradition.
            </p>
            <p className="text-sage-200 text-base leading-relaxed mb-5">
              Each cherry is handpicked at its ripest, sun-dried on wooden beds,
              and roasted to bring out its natural notes of cacao and sweet
              fruit.
            </p>
            <p className="text-sage-200 text-base leading-relaxed mb-10">
              Finca de Garces Coffee isn't just a drink — it's the story of a
              family's devotion, a land's abundance, and a community's pride
              poured into every cup.
            </p>

            {/* Farm stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
              {farmStats.map((s) => (
                <div
                  key={s.label}
                  className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center border border-white/10"
                >
                  <div className="w-8 h-8 flex items-center justify-center mx-auto mb-2">
                    <i className={`${s.icon} text-orange-400 text-lg`}></i>
                  </div>
                  <div className="text-white font-bold text-lg">{s.value}</div>
                  <div className="text-sage-300 text-xs mt-1">{s.label}</div>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 flex-wrap">
              <a
                href="#map"
                className="flex items-center justify-center gap-2 px-7 py-4 border-2 border-white/40 hover:border-white text-white rounded-full text-sm font-bold tracking-wide transition-all duration-300 hover:bg-white/10"
              >
                <i className="ri-map-pin-line"></i>
                Find on Map
              </a>
              <a
                href="#farms"
                className="flex items-center justify-center gap-2 px-7 py-4 border-2 border-white/40 hover:border-white text-white rounded-full text-sm font-bold tracking-wide transition-all duration-300 hover:bg-white/10"
              >
                <i className="ri-store-2-line"></i>
                View in Directory
              </a>
            </div>

          </div>

          {/* Right: Images */}
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <img
                src={featFincaMountain}
                alt="Finca de Garces main farm"
                className="w-full h-48 sm:h-72 md:h-[400px] object-cover object-top rounded-2xl"
              />
            </div>
            <div>
              <img
                src={featFincaWorker}
                alt="Coffee nursery at Finca de Garces"
                className="w-full h-36 object-cover object-top rounded-xl"
              />
            </div>
            <div>
              <img
                src={featFincaBeans}
                alt="Coffee beans from Finca de Garces"
                className="w-full h-36 object-cover object-top rounded-xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
