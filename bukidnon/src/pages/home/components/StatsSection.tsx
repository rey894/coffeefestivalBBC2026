import { pcqcChampions } from '@/data/coffee';

const stats = [
  { value: '9,042', label: 'Metric Tons', desc: '2022 coffee production volume', icon: 'ri-scales-line' },
  { value: '#1', label: 'National Ranking', desc: 'Top coffee producing province', icon: 'ri-award-line' },
  { value: '9,008', label: 'Hectares', desc: 'Total coffee plantation area', icon: 'ri-plant-line' },
  { value: '10,000', label: 'Hectares', desc: 'Planned Arabica expansion', icon: 'ri-seedling-line' },
];

export default function StatsSection() {
  return (
    <section className="py-32 relative overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/4226923/pexels-photo-4226923.jpeg"
          alt="Coffee statistics background"
          className="w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-amber-900/90 via-amber-800/80 to-amber-700/90"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 md:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-5xl md:text-7xl font-bold text-white mb-6">
            BUKIDNON COFFEE
            <span className="block text-amber-300">BY THE NUMBERS</span>
          </h2>
          <div className="flex items-center justify-center mb-8">
            <div className="w-20 h-px bg-amber-400"></div>
            <div className="w-3 h-3 bg-amber-400 rounded-full mx-3"></div>
            <div className="w-20 h-px bg-amber-400"></div>
          </div>
          <p className="text-xl text-amber-200 max-w-4xl mx-auto leading-relaxed">
            Ranked #2 in the Philippines for coffee production, Bukidnon is establishing itself as the future
            Arabica Capital with ambitious expansion plans and award-winning quality.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8 hover:bg-white/15 transition-all duration-300 group">
                <div className="w-16 h-16 flex items-center justify-center bg-white/20 rounded-full mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <i className={`${stat.icon} text-2xl text-amber-300`}></i>
                </div>
                <div className="text-2xl sm:text-4xl md:text-5xl font-bold text-white mb-2">{stat.value}</div>
                <h3 className="text-xl font-bold text-amber-200 mb-3">{stat.label}</h3>
                <p className="text-amber-100 text-sm leading-relaxed">{stat.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* PCQC Champions */}
        <div>
          <div className="text-center mb-12">
            <h3 className="text-2xl sm:text-4xl md:text-5xl font-bold text-amber-300 mb-4">2025 PCQC CHAMPIONS</h3>
            <div className="flex items-center justify-center mb-6">
              <div className="w-16 h-px bg-amber-400"></div>
              <div className="w-3 h-3 bg-amber-400 rounded-full mx-3"></div>
              <div className="w-16 h-px bg-amber-400"></div>
            </div>
            <p className="text-lg text-amber-200 max-w-3xl mx-auto">
              Philippine Coffee Quality Competition winners representing Bukidnon's excellence
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {pcqcChampions.map((champion) => (
              <div
                key={champion.rank}
                className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-amber-400/30 hover:bg-white/15 transition-all duration-300 hover:scale-105 ring-2 ring-amber-400/50"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 flex items-center justify-center rounded-full font-bold text-lg ${champion.rankColor}`}>
                    #{champion.rank}
                  </div>
                </div>
                <h4 className="text-xl font-bold text-white mb-2">{champion.name}</h4>
                <p className="text-amber-300 font-semibold mb-1">{champion.farm}</p>
                <p className="text-amber-200 text-sm mb-3">{champion.municipality}</p>
                {champion.score && (
                  <div className="bg-amber-600/20 rounded-lg p-3 mb-3">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-amber-300">{champion.score}</div>
                      <div className="text-xs text-amber-200">PCQC Score</div>
                    </div>
                  </div>
                )}
                <div className="text-xs text-amber-200 bg-white/5 rounded-lg p-2">{champion.type}</div>
              </div>
            ))}
          </div>

          {/* Special Recognition */}
          <div className="bg-gradient-to-r from-amber-600/20 to-amber-700/20 rounded-2xl p-8 border border-amber-400/30 mb-12">
            <h4 className="text-2xl font-bold text-amber-300 mb-6 text-center flex items-center justify-center">
              <i className="ri-star-line mr-3"></i>
              Special Recognition
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white/10 rounded-xl p-6 text-center">
                <div className="w-16 h-16 flex items-center justify-center bg-amber-500 rounded-full mx-auto mb-4">
                  <i className="ri-medal-line text-2xl text-white"></i>
                </div>
                <h5 className="text-lg font-bold text-white mb-2">Jocelyn Sulatan</h5>
                <p className="text-amber-300 font-semibold mb-1">MILFACO</p>
                <p className="text-amber-200 text-sm mb-3">Talakag</p>
                <div className="bg-amber-600 text-white px-4 py-2 rounded-full text-sm font-bold">
                  Best Arabica Honey Process
                </div>
              </div>
              <div className="bg-white/10 rounded-xl p-6 text-center">
                <div className="w-16 h-16 flex items-center justify-center bg-green-500 rounded-full mx-auto mb-4">
                  <i className="ri-group-line text-2xl text-white"></i>
                </div>
                <h5 className="text-lg font-bold text-white mb-2">Multiple Winners</h5>
                <p className="text-amber-300 font-semibold mb-1">MILFACO Cooperative</p>
                <p className="text-amber-200 text-sm mb-3">Talakag, Bukidnon</p>
                <div className="bg-green-600 text-white px-4 py-2 rounded-full text-sm font-bold">
                  3 PCQC Finalists
                </div>
              </div>
            </div>
          </div>

          {/* Summary */}
          <div className="text-center">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 max-w-5xl mx-auto border border-amber-400/30">
              <h3 className="text-3xl font-bold text-amber-300 mb-6">Coffee Excellence &amp; Future Vision</h3>
              <p className="text-lg text-amber-100 leading-relaxed mb-6">
                With <strong>7 winners</strong> in the 2025 Philippine Coffee Quality Competition, Bukidnon solidifies
                its position as the <strong>Arabica Capital of the Philippines</strong>. Our 10,000-hectare expansion
                plan and award-winning quality demonstrate our commitment to coffee excellence.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                <div className="bg-white/10 rounded-xl p-4">
                  <div className="text-2xl font-bold text-white mb-2">7 Winners</div>
                  <div className="text-amber-300 text-sm">2025 PCQC Champions</div>
                </div>
                <div className="bg-white/10 rounded-xl p-4">
                  <div className="text-2xl font-bold text-white mb-2">84.02</div>
                  <div className="text-amber-300 text-sm">Highest PCQC Score</div>
                </div>
                <div className="bg-white/10 rounded-xl p-4">
                  <div className="text-2xl font-bold text-white mb-2">5 Farms</div>
                  <div className="text-amber-300 text-sm">Award-Winning Producers</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
