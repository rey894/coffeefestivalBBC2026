import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import fincaHeroImage from '../../assets/Finca_Hero_Image.jpeg';
import flavorProfileImg from '../../assets/Flavor_profile_img.jpeg';
import gallery1 from '../../assets/1.jpeg';
import gallery2 from '../../assets/2.jpeg';
import gallery3 from '../../assets/3.jpeg';
import gallery4 from '../../assets/4.jpeg';
import Navbar from '../home/components/Navbar';
import Footer from '../home/components/Footer';

const galleryImages = [
  {
    src: gallery1,
    caption: 'Raking sun-dried coffee beans on the drying bed — an FDG daily ritual',
  },
  {
    src: gallery2,
    caption: 'Maynard and a farm hand carefully inspecting beans on the drying trays',
  },
  {
    src: gallery3,
    caption: 'The sorting team meticulously hand-picking defects before packaging',
  },
  {
    src: gallery4,
    caption: 'The Finca de Garces family and farm team — the people behind every cup',
  },
];

const timeline = [
  {
    year: '1952',
    title: 'The First Seeds',
    icon: 'ri-seedling-line',
    badge: 'Founding Milestone',
    desc: 'Lolo Ernesto Garces planted the first Arabica seedlings on a small plot of land in the highlands of Pangantucan, Bukidnon — a gift from a Jesuit missionary who believed in the land\'s potential.',
  },
  {
    year: '1978',
    title: 'Growing the Dream',
    icon: 'ri-plant-line',
    badge: 'Farm Expansion',
    desc: 'His son, Manolito, expanded the farm to 12 hectares, introducing traditional wet-processing methods and building the first wooden drying beds that still stand today.',
  },
  {
    year: '2003',
    title: 'Recognition & Awards',
    icon: 'ri-trophy-line',
    badge: 'First Regional Award',
    desc: 'Finca de Garces earned its first regional award at the Bukidnon Coffee Festival, putting the family\'s beans on the map and attracting buyers from Manila and abroad.',
  },
  {
    year: '2019',
    title: 'PCQC Champions',
    icon: 'ri-award-line',
    badge: 'Score: 84.02',
    desc: 'Manolito Garces topped the Philippine Coffee Quality Competition with a score of 84.02, cementing Finca de Garces as one of the finest Arabica producers in the country.',
  },
  {
    year: '2024',
    title: 'A New Generation',
    icon: 'ri-rocket-line',
    badge: 'Future Forward',
    desc: 'Maynard Joseph Garces, the third generation, now leads the farm with a vision to blend tradition with sustainability — expanding eco-tourism and direct-trade partnerships worldwide.',
  },
];

const flavorNotes = [
  { label: 'Cacao', icon: 'ri-seedling-line', intensity: 90 },
  { label: 'Sweet Fruit', icon: 'ri-plant-line', intensity: 75 },
  { label: 'Brown Sugar', icon: 'ri-drop-line', intensity: 65 },
  { label: 'Citrus Zest', icon: 'ri-sun-line', intensity: 50 },
];

export default function FincaDeGarces() {
  const [activeYear, setActiveYear] = useState<string | null>(null);
  const [visibleYears, setVisibleYears] = useState<Set<string>>(new Set());
  const timelineRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    timelineRefs.current.forEach((ref, i) => {
      if (!ref) return;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setVisibleYears(prev => new Set([...prev, timeline[i].year]));
          }
        },
        { threshold: 0.25 }
      );
      observer.observe(ref);
      observers.push(observer);
    });
    return () => observers.forEach(o => o.disconnect());
  }, []);

  return (
    <div className="min-h-screen bg-amber-50">
      <Navbar />

      {/* Hero */}
      <div className="relative h-80 sm:h-[520px] md:h-[680px] overflow-hidden">
        <img
          src={fincaHeroImage}
          alt="Finca de Garces Coffee Farm"
          className="w-full h-full object-cover object-center scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/70"></div>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 pt-16 sm:pt-20">
          <div className="flex items-center space-x-3 mb-4 sm:mb-6">
            <div className="w-8 sm:w-12 h-px bg-amber-400"></div>
            <span className="text-amber-400 text-xs font-bold tracking-widest uppercase">Feature Story</span>
            <div className="w-8 sm:w-12 h-px bg-amber-400"></div>
          </div>
          <h1 className="text-3xl sm:text-5xl md:text-7xl font-bold text-white mb-3 sm:mb-4 leading-tight">
            Finca de Garces
          </h1>
          <p className="text-base sm:text-xl md:text-2xl text-amber-200 italic font-light mb-6 sm:mb-8">
            A Family's Devotion, A Land's Abundance
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-amber-300 text-sm">
            <span className="flex items-center space-x-2">
              <i className="ri-map-pin-line"></i>
              <span>Pangantucan, Bukidnon</span>
            </span>
            <span className="flex items-center space-x-2">
              <i className="ri-calendar-line"></i>
              <span>Est. 1952</span>
            </span>
            <span className="flex items-center space-x-2">
              <i className="ri-award-line"></i>
              <span>PCQC Champion 2019</span>
            </span>
          </div>
        </div>
      </div>

      {/* Intro */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 md:px-8 max-w-4xl">
          <div className="text-center mb-12">
            <p className="text-amber-700 text-sm font-bold tracking-widest uppercase mb-4">The Story</p>
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold text-amber-950 mb-8 leading-tight">
              Where Every Cup Tells a Story
            </h2>
          </div>
          <div className="prose prose-lg max-w-none text-amber-900 leading-relaxed space-y-6">
            <p className="text-base sm:text-xl leading-relaxed">
              In the misty highlands of Bukidnon, where fertile volcanic soil and cool mountain air meet at elevations above 1,200 meters, the Garces family planted their first coffee trees over seven decades ago. What began as a humble family plot has grown into one of the Philippines' most celebrated Arabica estates.
            </p>
            <p className="text-lg leading-relaxed text-amber-800">
              <strong className="text-amber-950">Finca de Garces</strong> is not just a farm — it is a living testament to patience, tradition, and an unwavering love for the land. Every tree on the property has been tended by hand, every cherry picked at its precise moment of ripeness, and every batch roasted with the same care that Lolo Ernesto brought to his very first harvest.
            </p>
            <p className="text-lg leading-relaxed text-amber-800">
              The farm's Arabica beans carry the unmistakable character of Bukidnon's terroir: notes of dark cacao, sweet tropical fruit, and a lingering brown sugar finish that has earned the Garces family a score of <strong className="text-amber-950">84.02 at the Philippine Coffee Quality Competition</strong> — placing them among the nation's elite producers.
            </p>
          </div>
        </div>
      </section>

      {/* Flavor Profile */}
      <section className="py-16 bg-amber-950 text-white">
        <div className="container mx-auto px-6 md:px-8 max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center">
            <div>
              <p className="text-amber-400 text-sm font-bold tracking-widest uppercase mb-4">Tasting Notes</p>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6">Flavor Profile</h2>
              <p className="text-amber-200 leading-relaxed mb-10">
                Our Arabica beans develop their complex flavor profile through the unique combination of Bukidnon's volcanic soil, high altitude, and the Garces family's meticulous processing methods.
              </p>
              <div className="space-y-6">
                {flavorNotes.map((note) => (
                  <div key={note.label}>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 flex items-center justify-center bg-amber-700 rounded-full">
                          <i className={`${note.icon} text-amber-200 text-sm`}></i>
                        </div>
                        <span className="font-semibold text-amber-100">{note.label}</span>
                      </div>
                      <span className="text-amber-400 text-sm font-bold">{note.intensity}%</span>
                    </div>
                    <div className="w-full bg-amber-800/50 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-amber-500 to-amber-300 h-2 rounded-full transition-all duration-1000"
                        style={{ width: `${note.intensity}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative md:pb-8">
              <div className="w-full h-64 sm:h-80 md:h-96 rounded-2xl overflow-hidden">
                <img
                  src={flavorProfileImg}
                  alt="Finca de Garces Arabica Beans"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="mt-4 flex items-center gap-4 md:mt-0 md:absolute md:-bottom-6 md:-left-6 md:block bg-amber-600 text-white rounded-2xl p-4 md:p-6 md:w-40">
                <div className="text-3xl md:text-4xl font-bold">84.02</div>
                <div className="text-amber-200 text-xs font-semibold md:mt-1">PCQC Score 2019</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-20 bg-amber-50">
        <div className="container mx-auto px-6 md:px-8">
          <div className="text-center mb-14">
            <p className="text-amber-700 text-sm font-bold tracking-widest uppercase mb-4">Visual Journey</p>
            <h2 className="text-3xl md:text-5xl font-bold text-amber-950">Life at the Farm</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {galleryImages.map((img, i) => (
              <div key={i} className="group relative overflow-hidden rounded-2xl h-52 sm:h-56 lg:h-72">
                <img
                  src={img.src}
                  alt={img.caption}
                  className="w-full h-full object-cover object-top sm:group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute bottom-0 left-0 right-0 p-3 sm:translate-y-full sm:group-hover:translate-y-0 transition-transform duration-300">
                  <p className="text-white text-xs sm:text-sm font-medium leading-snug">{img.caption}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-amber-950 overflow-hidden">
        <div className="container mx-auto px-6 md:px-8 max-w-5xl">
          <div className="text-center mb-12">
            <p className="text-amber-400 text-sm font-bold tracking-widest uppercase mb-4">Our History</p>
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold text-white">Seven Decades of Excellence</h2>
            <p className="text-amber-400 mt-4 text-sm max-w-md mx-auto">Click any milestone to explore the story behind it.</p>
          </div>

          {/* Year pills */}
          <div className="flex justify-center gap-2 mb-16 flex-wrap">
            {timeline.map((item) => (
              <button
                key={item.year}
                onClick={() => setActiveYear(activeYear === item.year ? null : item.year)}
                className={`px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-sm font-bold tracking-wide transition-all duration-300 cursor-pointer ${
                  activeYear === item.year
                    ? 'bg-amber-500 text-white scale-110 shadow-lg shadow-amber-500/30'
                    : 'bg-amber-800/50 text-amber-300 hover:bg-amber-700 hover:text-white'
                }`}
              >
                {item.year}
              </button>
            ))}
          </div>

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-amber-700 md:-translate-x-px"></div>

            <div className="space-y-10">
              {timeline.map((item, i) => {
                const isActive = activeYear === item.year;
                const isVisible = visibleYears.has(item.year);
                const isLeft = i % 2 === 0;
                return (
                  <div
                    key={item.year}
                    ref={el => { timelineRefs.current[i] = el; }}
                    onClick={() => setActiveYear(activeYear === item.year ? null : item.year)}
                    className={`relative flex items-start md:items-center gap-6 cursor-pointer transition-all duration-700
                      ${isLeft ? 'flex-col md:flex-row' : 'flex-col md:flex-row-reverse'}
                      ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}
                    `}
                  >
                    {/* Card */}
                    <div className={`flex-1 pl-12 md:pl-0 ${isLeft ? 'md:pr-12 md:text-right' : 'md:pl-12 md:text-left'}`}>
                      <div className={`rounded-2xl p-4 sm:p-6 border-2 transition-all duration-300
                        ${isActive
                          ? 'bg-amber-700 border-amber-400 shadow-xl shadow-amber-900/50 scale-[1.02]'
                          : 'bg-amber-900 border-amber-700 hover:border-amber-500 hover:bg-amber-800'
                        }`}
                      >
                        {/* Large background year watermark */}
                        <div className={`text-6xl md:text-7xl font-black leading-none mb-2 transition-colors duration-300 ${isActive ? 'text-amber-300/70' : 'text-amber-500/60'}`}>
                          {item.year}
                        </div>
                        <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                        <p className={`leading-relaxed text-sm transition-colors duration-300 ${isActive ? 'text-amber-100' : 'text-amber-300'}`}>
                          {item.desc}
                        </p>
                        {/* Badge — visible when active */}
                        <div className={`overflow-hidden transition-all duration-500 ${isActive ? 'max-h-20 mt-4 opacity-100' : 'max-h-0 opacity-0'}`}>
                          <div className="flex items-center gap-2 text-amber-400 text-xs font-bold tracking-wide pt-4 border-t border-amber-600/40">
                            <i className={`${item.icon} text-sm`}></i>
                            <span>{item.badge}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Node */}
                    <div className={`absolute left-4 md:static md:left-auto md:translate-x-0 flex-shrink-0 flex items-center justify-center rounded-full border-4 z-10 transition-all duration-300
                      ${isActive
                        ? 'w-12 h-12 bg-amber-500 border-amber-300 shadow-lg shadow-amber-500/50 ring-4 ring-amber-400/30'
                        : 'w-8 h-8 bg-amber-700 border-amber-950 hover:bg-amber-600'
                      }`}
                    >
                      <i className={`${item.icon} text-white transition-all duration-300 ${isActive ? 'text-base' : 'text-xs'}`}></i>
                    </div>

                    <div className="flex-1 hidden md:block" />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-amber-800 to-amber-950 text-white text-center">
        <div className="container mx-auto px-6 md:px-8 max-w-3xl">
          <div className="w-16 h-16 flex items-center justify-center bg-amber-600 rounded-full mx-auto mb-8">
            <i className="ri-cup-line text-2xl text-white"></i>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold mb-6">Visit Finca de Garces</h2>
          <p className="text-amber-200 text-lg leading-relaxed mb-10">
            Experience the farm firsthand. Join a guided tour, taste freshly brewed Arabica straight from the source, and meet the family behind every cup.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/apply"
              className="px-8 py-4 bg-amber-500 hover:bg-amber-400 text-white rounded-full font-bold text-lg transition-all duration-300 hover:scale-105 whitespace-nowrap cursor-pointer"
            >
              Join Our Community
            </Link>
            <Link
              to="/"
              className="px-8 py-4 border-2 border-amber-400 text-amber-200 hover:bg-amber-400/20 rounded-full font-bold text-lg transition-all duration-300 whitespace-nowrap cursor-pointer"
            >
              Explore More Stories
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
