import { useState } from 'react';
import { coffeeBusinesses, CoffeeBusiness } from '@/data/coffee';

export default function DirectorySection() {
  const [search, setSearch] = useState('');
  const [municipality, setMunicipality] = useState('all');
  const [businessType, setBusinessType] = useState('all');

  const filtered = coffeeBusinesses.filter((b) => {
    const matchSearch =
      b.name.toLowerCase().includes(search.toLowerCase()) ||
      b.municipality.toLowerCase().includes(search.toLowerCase()) ||
      b.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()));
    const matchMunicipality = municipality === 'all' || b.municipality === municipality;
    const matchType = businessType === 'all' || b.type === businessType;
    return matchSearch && matchMunicipality && matchType;
  });

  return (
    <section id="farms" className="py-20 bg-gradient-to-b from-white to-accent-50">
      <div className="container mx-auto px-6 md:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-forest-700 mb-6 font-display">
            Coffee Directory
          </h2>
          <div className="flex items-center justify-center mb-8">
            <div className="w-20 h-px bg-primary-600"></div>
            <div className="w-3 h-3 bg-primary-600 rounded-full mx-3"></div>
            <div className="w-20 h-px bg-primary-600"></div>
          </div>
          <p className="text-xl text-primary-800 max-w-3xl mx-auto">
            Connect directly with Bukidnon's finest coffee producers, roasters, and café owners. Discover authentic
            experiences and premium coffee products.
          </p>
        </div>

        {/* Filters */}
        <div className="bg-white/80 backdrop-blur-md rounded-2xl p-8 mb-12 border border-primary-200">
          <div className="relative mb-6">
            <i className="ri-search-line absolute left-4 top-1/2 -translate-y-1/2 text-primary-500 text-lg"></i>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search coffee businesses, locations, or specialties..."
              className="w-full pl-14 pr-6 py-4 bg-white border-2 border-primary-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-600 focus:border-primary-600 transition-all duration-300 text-primary-900 placeholder-primary-500 text-sm"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-lg font-semibold text-primary-900 mb-3">Municipality</label>
              <select
                value={municipality}
                onChange={(e) => setMunicipality(e.target.value)}
                className="w-full px-4 py-3 bg-white border-2 border-primary-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-600 focus:border-primary-600 transition-all duration-300 text-primary-900 font-medium text-sm"
              >
                <option value="all">All Municipalities</option>
                <option value="Impasug-ong">Impasug-ong</option>
                <option value="Lantapan">Lantapan</option>
                <option value="Malaybalay City">Malaybalay City</option>
                <option value="Manolo Fortich">Manolo Fortich</option>
                <option value="Pangantucan">Pangantucan</option>
                <option value="Valencia">Valencia</option>
              </select>
            </div>
            <div>
              <label className="block text-lg font-semibold text-primary-900 mb-3">Business Type</label>
              <select
                value={businessType}
                onChange={(e) => setBusinessType(e.target.value)}
                className="w-full px-4 py-3 bg-white border-2 border-primary-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-600 focus:border-primary-600 transition-all duration-300 text-primary-900 font-medium text-sm"
              >
                <option value="all">All Business Types</option>
                <option value="farm">Farm</option>
                <option value="roastery">Roastery</option>
                <option value="café">Café</option>
                <option value="retailer">Retailer</option>
              </select>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between mb-8">
          <p className="text-primary-800 font-semibold">
            <span className="text-2xl">{filtered.length}</span>
            <span className="ml-2">Coffee Businesses</span>
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {filtered.map((b: CoffeeBusiness) => (
            <div key={b.id} className="bg-white rounded-2xl overflow-hidden border border-primary-200 hover:scale-105 transition-all duration-500 group">
              <div className="relative overflow-hidden h-48">
                <img
                  src={b.image}
                  alt={b.name}
                  className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                {b.featured && (
                  <div className="absolute top-4 right-4 bg-primary-600 text-white px-3 py-1 rounded-full text-sm font-bold flex items-center space-x-1">
                    <i className="ri-star-fill text-xs"></i>
                    <span>FEATURED</span>
                  </div>
                )}
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-primary-900 mb-2">{b.name}</h3>
                <p className="text-primary-700 mb-4 line-clamp-2 text-sm">{b.description}</p>
                <div className="space-y-2 mb-4 text-sm text-primary-700">
                  <div className="flex items-center space-x-2">
                    <i className="ri-map-pin-line"></i>
                    <span>{b.municipality}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <i className="ri-phone-line"></i>
                    <span>{b.phone}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <i className="ri-mail-line"></i>
                    <span>{b.email}</span>
                  </div>
                </div>
                <div className="mb-4">
                  <div className="flex items-center text-sm text-primary-700 mb-1">
                    <i className="ri-time-line mr-2"></i>
                    <span className="font-medium">Business Hours</span>
                  </div>
                  <div className="text-xs text-primary-600 ml-6">{b.hours}</div>
                </div>
                <div className="flex flex-wrap gap-2 mb-6">
                  {b.tags.map((tag) => (
                    <span key={tag} className="px-3 py-1 bg-accent-100 text-primary-800 rounded-full text-xs font-semibold">
                      {tag}
                    </span>
                  ))}
                </div>
                {b.id === 'farm-008' ? (
                  <a
                    href="#feature-section"
                    className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 px-4 rounded-xl font-bold transition-all duration-300 flex items-center justify-center space-x-2 whitespace-nowrap cursor-pointer"
                  >
                    <span>LEARN MORE</span>
                    <i className="ri-arrow-right-line"></i>
                  </a>
                ) : (
                  <button className="w-full bg-primary-700 hover:bg-primary-800 text-white py-3 px-4 rounded-xl font-bold transition-all duration-300 flex items-center justify-center space-x-2 whitespace-nowrap cursor-pointer">
                    <span>LEARN MORE</span>
                    <i className="ri-arrow-right-line"></i>
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
