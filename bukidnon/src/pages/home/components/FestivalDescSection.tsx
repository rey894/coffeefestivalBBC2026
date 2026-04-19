import organizerBbc from "@/assets/organizer-bbc.png";
import organizerBct from "@/assets/organizer-bct.png";
import organizerMm from "@/assets/organizer-mm.png";
import festDescImg from "@/assets/FestDesc-Image.jpg";
import poweredByDevconBuk from "@/assets/poweredby-devcon-bukidnon.png";
import poweredByHaturiko from "@/assets/poweredby-haturiko.png";
import poweredByBoondocks from "@/assets/poweredby-boondocks-kreatives.png";

const highlights = [
  {
    icon: "ri-book-open-line",
    title: "Learn",
    desc: "Farmer-focused talks and discussions on coffee industry growth",
  },
  {
    icon: "ri-map-pin-line",
    title: "Experience",
    desc: "Explore farm tourism, coffee cupping sessions, and featured cafes",
  },
  {
    icon: "ri-trophy-line",
    title: "Compete",
    desc: "Showcase skills in brew and latte art competitions",
  },
  {
    icon: "ri-leaf-line",
    title: "Cultivate",
    desc: "Witness the SEA Green Coffee Competition Philippines National Round",
  },
];

const organizers = [
  {
    id: "bukidnon-mark",
    name: "Bukidnon Organizer Mark",
    src: organizerBbc,
    className: "h-20 md:h-24",
  },
  {
    id: "montesclaros",
    name: "M. Montesclaros Holdings Incorporated",
    src: organizerMm,
    className: "h-24 md:h-28",
  },
  {
    id: "coffee-tribe",
    name: "Bukidnon Coffee Tribe",
    src: organizerBct,
    className: "h-28 md:h-32",
  },
] as const;

const poweredBy = [
  {
    id: "devcon-bukidnon",
    name: "DEVCON Bukidnon",
    src: poweredByDevconBuk,
    className: "h-16 md:h-20",
  },
  {
    id: "haturiko",
    name: "Haturiko Inc",
    src: poweredByHaturiko,
    className: "h-20 md:h-24",
  },
  {
    id: "boondocks-kreatives",
    name: "Boondocks Kreatives",
    src: poweredByBoondocks,
    className: "h-24 md:h-28",
  },
] as const;

export default function FestivalDescSection() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text */}
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-px bg-orange-500"></div>
              <span className="text-orange-500 text-sm font-bold tracking-widest uppercase">
                About the Festival
              </span>
            </div>
            {/* <img
              src="https://storage.readdy-site.link/project_files/b3f87e5a-f8a7-41ef-a35a-8f936a7cbfc5/c3b27e2b-b2f0-462c-b9da-c1bbd8d48745_BCF-logo-full-brown.png?v=2972d90b1f163052056d7f8e1c87e9f8"
              alt="Bukidnon Coffee Festival"
              className="h-28 w-auto object-contain mb-6"
            /> */}
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-forest-700 mb-6 leading-tight font-display">
              Bukidnon Coffee Festival
            </h2>
            <p className="text-lg text-brown-600 leading-relaxed mb-6">
              Experience Bukidnon's thriving passion and culture in a series of
              events and talks meant to foster partnership, growth, and
              collaboration within each step of coffee's journey to our
              community
            </p>

            {/*
            <p className="text-base text-brown-500 leading-relaxed mb-6">
              From the misty slopes of Mount Kitanglad to the fertile valleys of Pangantucan, Bukidnon produces
              some of the most exceptional specialty coffee in Southeast Asia. Our festival brings together
              farmers, roasters, baristas, and coffee enthusiasts to celebrate this remarkable legacy.
            </p>
            <p className="text-base text-brown-500 leading-relaxed mb-10">
              Featuring live competitions, farm tours, cupping sessions, cultural performances, and a vibrant
              marketplace — the Bukidnon Coffee Festival is where every cup tells a story of passion, tradition,
              and mountain-grown excellence.
            </p>
            */}

            {/* Stats row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {[
                { value: "3 Days", label: "of Festivities" },
                { value: "30+", label: "Exhibitors" },
                { value: "200+", label: "Expected Visitors" },
              ].map((s) => (
                <div
                  key={s.label}
                  className="text-center border border-sage-200 rounded-xl p-4 bg-sage-50"
                >
                  <div className="text-2xl font-bold text-forest-700 mb-1">
                    {s.value}
                  </div>
                  <div className="text-xs text-brown-500 font-medium uppercase tracking-wide">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Image + highlights */}
          <div>
            <div className="relative mb-8">
              <img
                // src="https://readdy.ai/api/search-image?query=vibrant outdoor coffee festival in Philippines with colorful stalls farmers displaying coffee products crowd of visitors tasting coffee warm festive atmosphere green and orange decorations tropical setting&width=700&height=480&seq=festival-desc-01&orientation=landscape"
                src={festDescImg}
                alt="Bukidnon Coffee Festival atmosphere"
                className="w-full h-48 sm:h-60 md:h-72 object-cover object-top rounded-2xl"
              />
            </div>

            <div className="grid grid-cols-2 gap-4 mt-8">
              {highlights.map((h) => (
                <div
                  key={h.title}
                  className="flex items-start space-x-3 p-4 bg-sage-50 rounded-xl border border-sage-100 hover:border-sage-300 transition-colors duration-300"
                >
                  <div className="w-9 h-9 flex items-center justify-center bg-forest-600 rounded-lg flex-shrink-0">
                    <i className={`${h.icon} text-white text-base`}></i>
                  </div>
                  <div>
                    <div className="text-sm font-bold text-forest-700 mb-1">
                      {h.title}
                    </div>
                    <div className="text-xs text-brown-500 leading-relaxed">
                      {h.desc}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 overflow-hidden rounded-[2rem]  p-6  md:p-8">
          <div className="mb-6 flex items-center gap-3">
            <div className="h-px w-10 bg-orange-400"></div>
            <span className="text-sm font-bold uppercase tracking-[0.24em] text-orange-500">
              Organized by
            </span>
          </div>

          <div className="grid gap-6 sm:grid-cols-3 sm:items-center">
            {organizers.map((organizer) => (
              <div
                key={organizer.id}
                className="flex min-h-[9rem] items-center justify-center px-4 py-6"
              >
                <img
                  src={organizer.src}
                  alt={organizer.name}
                  className={`${organizer.className} w-auto object-contain`}
                />
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 overflow-hidden rounded-[2rem]  p-6  md:p-8">
          <div className="mb-6 flex items-center gap-3">
            <div className="h-px w-10 bg-orange-400"></div>
            <span className="text-sm font-bold uppercase tracking-[0.24em] text-orange-500">
              Web Portal Powered by
            </span>
          </div>

          <div className="grid gap-6 sm:grid-cols-3 sm:items-center">
            {poweredBy.map((item) => (
              <div
                key={item.id}
                className="flex min-h-[9rem] items-center justify-center px-4 py-6"
              >
                <img
                  src={item.src}
                  alt={item.name}
                  className={`${item.className} w-auto object-contain`}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
