import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { coffeeBusinesses, CoffeeBusiness } from '@/data/coffee';

delete (L.Icon.Default.prototype as unknown as Record<string, unknown>)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

function escHtml(str: string | undefined | null): string {
  return String(str ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
}

const MARKER_COLORS: Record<string, string> = {
  farm: '#10B981',
  roastery: '#F59E0B',
  café: '#EF4444',
  retailer: '#8B5CF6',
};

const VISIBLE_TYPES: CoffeeBusiness['type'][] = ['farm', 'café'];

const CATEGORIES = [
  { key: 'all', label: 'All Locations' },
  { key: 'café', label: 'Cafés' },
  { key: 'farm', label: 'Coffee Farms' },
];

const LEGEND = [
  { color: '#10B981', label: 'Coffee Farms' },
  { color: '#EF4444', label: 'Cafés' },
];

const PRODUCTS_MAP: Record<string, string[]> = {
  farm: ['Green Coffee Beans', 'Dried Coffee Cherries', 'Farm Tours'],
  roastery: ['Roasted Coffee Beans', 'Espresso Blends', 'Single Origin Bags'],
  café: ['Coffee Drinks', 'Local Pastries', 'Coffee Beans'],
  retailer: ['Retail Coffee Beans', 'Brewing Equipment', 'Coffee Accessories'],
};

interface BusinessDetailModalProps {
  business: CoffeeBusiness;
  onClose: () => void;
}

function BusinessDetailModal({ business, onClose }: BusinessDetailModalProps) {
  const color = MARKER_COLORS[business.type] || '#6B7280';
  const typeLabel = business.type.charAt(0).toUpperCase() + business.type.slice(1);
  const products = PRODUCTS_MAP[business.type] || [];

  const hoursDisplay = business.hours.includes(':')
    ? (() => {
        const colonIdx = business.hours.indexOf(':');
        const day = business.hours.substring(0, colonIdx).trim();
        const time = business.hours.substring(colonIdx + 1).trim();
        return { day, time };
      })()
    : { day: 'Daily', time: business.hours };

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4"
      style={{ backgroundColor: 'rgba(0,0,0,0.65)' }}
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl overflow-hidden w-full max-w-sm max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Hero image */}
        <div className="relative">
          <img
            src={business.image}
            alt={business.name}
            className="w-full h-52 object-cover object-top"
          />
          <button
            onClick={onClose}
            className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center bg-black/50 hover:bg-black/70 text-white rounded-full cursor-pointer transition-colors"
          >
            <i className="ri-close-line text-base"></i>
          </button>
          <span
            className="absolute bottom-3 left-3 text-xs font-bold px-3 py-1 rounded-full text-white uppercase tracking-wide"
            style={{ backgroundColor: color }}
          >
            {typeLabel}
          </span>
        </div>

        {/* Content */}
        <div className="p-5">
          <h2 className="text-2xl font-bold text-stone-900 mb-2" style={{ fontFamily: 'Georgia, serif' }}>
            {business.name}
          </h2>
          <p className="text-stone-500 text-sm leading-relaxed mb-5">{business.description}</p>

          {/* Contact Information */}
          <div className="bg-stone-50 rounded-xl p-4 mb-4">
            <div className="flex items-center space-x-2 mb-3">
              <i className="ri-customer-service-2-line text-amber-700"></i>
              <h3 className="font-bold text-stone-800 text-sm">Contact Information</h3>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <div className="flex items-center space-x-1.5 mb-1">
                  <i className="ri-map-pin-line text-stone-400 text-xs"></i>
                  <span className="text-xs font-semibold text-stone-700">Location</span>
                </div>
                <p className="text-xs text-stone-500 leading-relaxed pl-4">{business.address}</p>
                <p className="text-xs text-stone-500 pl-4">{business.municipality}</p>
              </div>
              <div>
                <div className="flex items-center space-x-1.5 mb-1">
                  <i className="ri-phone-line text-stone-400 text-xs"></i>
                  <span className="text-xs font-semibold text-stone-700">Phone</span>
                </div>
                <p className="text-xs text-stone-500 pl-4">{business.phone}</p>
              </div>
              {business.email && (
                <div className="col-span-2">
                  <div className="flex items-center space-x-1.5 mb-1">
                    <i className="ri-mail-line text-stone-400 text-xs"></i>
                    <span className="text-xs font-semibold text-stone-700">Email</span>
                  </div>
                  <p className="text-xs text-stone-500 pl-4">{business.email}</p>
                </div>
              )}
            </div>
          </div>

          {/* Business Hours */}
          <div className="bg-stone-50 rounded-xl p-4 mb-4">
            <div className="flex items-center space-x-2 mb-3">
              <i className="ri-time-line text-amber-700"></i>
              <h3 className="font-bold text-stone-800 text-sm">Business Hours</h3>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-stone-700">{hoursDisplay.day}</span>
              <span className="text-sm text-stone-500">{hoursDisplay.time}</span>
            </div>
          </div>

          {/* Specialties & Products */}
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <h3 className="font-bold text-stone-800 text-sm mb-2">Specialties</h3>
              <div className="flex flex-wrap gap-1.5">
                {business.tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-2.5 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h3 className="font-bold text-stone-800 text-sm mb-2">Products &amp; Services</h3>
              <ul className="space-y-1">
                {products.map((p) => (
                  <li key={p} className="flex items-center space-x-1.5 text-xs text-stone-600">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-600 flex-shrink-0"></span>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Business Details */}
          <div className="border-t border-stone-100 pt-4 mb-5">
            <h3 className="font-bold text-stone-800 text-sm mb-3">Business Details</h3>
            <div className="flex items-center justify-between text-sm">
              <span className="text-stone-500">Business Size</span>
              <span className="px-2.5 py-0.5 bg-stone-100 text-stone-700 rounded-full text-xs font-medium">
                {business.featured ? 'Medium' : 'Micro'}
              </span>
              <span className="text-stone-500">Established</span>
              <div className="flex items-center space-x-1 text-stone-600">
                <i className="ri-calendar-line text-xs"></i>
                <span className="text-xs">2018</span>
              </div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex gap-3">
            <a
              href={business.website ? `https://${business.website}` : business.facebook ? `https://facebook.com/${business.facebook}` : '#'}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center space-x-2 bg-stone-900 hover:bg-stone-800 text-white py-3 rounded-xl text-sm font-bold transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>VISIT PAGE</span>
              <i className="ri-external-link-line text-xs"></i>
            </a>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${business.lat},${business.lng}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center space-x-2 border border-stone-300 hover:border-stone-400 text-stone-700 hover:text-stone-900 py-3 rounded-xl text-sm font-bold transition-colors cursor-pointer whitespace-nowrap"
            >
              <i className="ri-map-pin-line text-xs"></i>
              <span>GET DIRECTIONS</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function MapSection() {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markerMapRef = useRef<Map<string, L.CircleMarker>>(new Map());
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [modalBusiness, setModalBusiness] = useState<CoffeeBusiness | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const [showTwoFingerHint, setShowTwoFingerHint] = useState(false);
  const hintTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const visibleBusinesses = coffeeBusinesses.filter((b) => VISIBLE_TYPES.includes(b.type));

  const filtered =
    activeCategory === 'all'
      ? visibleBusinesses
      : visibleBusinesses.filter((b) => b.type === activeCategory);

  const counts: Record<string, number> = {
    all: visibleBusinesses.length,
    café: visibleBusinesses.filter((b) => b.type === 'café').length,
    farm: visibleBusinesses.filter((b) => b.type === 'farm').length,
  };

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 1024px)');

    const syncSidebarMode = (matches: boolean) => {
      setIsDesktop(matches);
      setSidebarOpen(matches);
    };

    syncSidebarMode(mediaQuery.matches);

    const handleChange = (event: MediaQueryListEvent) => {
      syncSidebarMode(event.matches);
    };

    mediaQuery.addEventListener('change', handleChange);

    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    const isMobile = !window.matchMedia('(min-width: 1024px)').matches;
    const map = L.map(mapRef.current, {
      zoomControl: false,
      scrollWheelZoom: false,
      dragging: !isMobile,
    }).setView([8.1, 125.1], 9);
    mapInstanceRef.current = map;

    // On mobile: require two fingers to pan the map so single-finger scrolls the page
    if (isMobile && mapRef.current) {
      const container = mapRef.current;

      const showHint = () => {
        setShowTwoFingerHint(true);
        if (hintTimerRef.current) clearTimeout(hintTimerRef.current);
        hintTimerRef.current = setTimeout(() => setShowTwoFingerHint(false), 1500);
      };

      const onTouchStart = (e: TouchEvent) => {
        if (e.touches.length >= 2) {
          map.dragging.enable();
        } else {
          map.dragging.disable();
          showHint();
        }
      };

      const onTouchEnd = () => {
        map.dragging.disable();
      };

      container.addEventListener('touchstart', onTouchStart, { passive: true });
      container.addEventListener('touchend', onTouchEnd, { passive: true });
    }

    L.control.zoom({ position: 'topright' }).addTo(map);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(map);

    // Global handler for "View Details" button inside Leaflet popup
    (window as unknown as Record<string, unknown>).selectBusiness = (id: string) => {
      const biz = visibleBusinesses.find((b) => b.id === id);
      if (biz) {
        setModalBusiness(biz);
      }
    };

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    markerMapRef.current.forEach((m) => m.remove());
    markerMapRef.current.clear();

    filtered.forEach((biz) => {
      const marker = L.circleMarker([biz.lat, biz.lng], {
        radius: biz.featured ? 13 : 9,
        fillColor: MARKER_COLORS[biz.type] || '#6B7280',
        color: '#FFFFFF',
        weight: 2.5,
        fillOpacity: 0.92,
      });

      const popupHtml = `
        <div style="font-family:sans-serif;min-width:220px;max-width:260px;">
          <img src="${escHtml(biz.image)}" alt="${escHtml(biz.name)}"
               style="width:100%;height:100px;object-fit:cover;border-radius:8px 8px 0 0;display:block;" />
          <div style="padding:12px;">
            <h3 style="margin:0 0 4px;font-size:14px;font-weight:700;color:#1a1a1a;">${escHtml(biz.name)}</h3>
            <p style="margin:0 0 6px;font-size:11px;color:#555;">${escHtml(biz.description.substring(0, 70))}...</p>
            <div style="font-size:11px;color:#888;margin-bottom:10px;">
              <span>&#128205; ${escHtml(biz.municipality)}</span>
            </div>
            <button
              onclick="window.selectBusiness('${escHtml(biz.id)}')"
              style="width:100%;background:#d97706;color:#fff;border:none;padding:8px;border-radius:6px;font-size:12px;font-weight:700;cursor:pointer;">
              View Details
            </button>
          </div>
        </div>
      `;

      marker.bindPopup(popupHtml, { maxWidth: 280, className: 'bukidnon-popup' });
      marker.addTo(map);
      markerMapRef.current.set(biz.id, marker);
    });
  }, [filtered, visibleBusinesses]);

  // Sidebar click: fly to pin + open Leaflet popup above pin
  const handleSidebarClick = (biz: CoffeeBusiness) => {
    const map = mapInstanceRef.current;
    if (!map) return;

    map.setView([biz.lat, biz.lng], 13, { animate: true });
    if (!isDesktop) setSidebarOpen(false);

    setTimeout(() => {
      const marker = markerMapRef.current.get(biz.id);
      if (marker) marker.openPopup();
    }, 400);
  };

  // Direct "open detail modal" from sidebar button
  const handleOpenModal = (e: React.MouseEvent, biz: CoffeeBusiness) => {
    e.stopPropagation();
    setModalBusiness(biz);
  };

  return (
    <section className="relative flex h-[70vh] overflow-hidden bg-stone-900 lg:h-screen" id="map">
      {/* Full detail modal */}
      {modalBusiness && (
        <BusinessDetailModal
          business={modalBusiness}
          onClose={() => setModalBusiness(null)}
        />
      )}

      {/* Mobile backdrop */}
      {!isDesktop && (
        <button
          aria-label="Close map sidebar"
          onClick={() => setSidebarOpen(false)}
          className={`fixed inset-0 z-[1090] bg-black/45 transition-opacity duration-300 ${
            sidebarOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
          }`}
        ></button>
      )}

      {/* Sidebar */}
      <div
        className={`z-30 flex flex-col border-r border-amber-600/30 bg-stone-900/95 backdrop-blur-md transition-all duration-300 ${
          isDesktop
            ? sidebarOpen
              ? 'relative h-full w-80 flex-shrink-0'
              : 'relative h-full w-0 flex-shrink-0 overflow-hidden border-r-0'
            : sidebarOpen
              ? 'fixed inset-y-0 left-0 z-[1100] w-[88vw] max-w-sm translate-x-0 shadow-2xl'
              : 'fixed inset-y-0 left-0 z-[1100] w-[88vw] max-w-sm -translate-x-full shadow-2xl pointer-events-none'
        }`}
      >
        {/* Header */}
        <div className="p-6 border-b border-stone-700/50 flex items-start justify-between">
          <div>
            <h2 className="text-xl font-bold text-amber-400 mb-1">Coffee Map</h2>
            <p className="text-stone-400 text-xs">Explore Bukidnon&apos;s coffee businesses</p>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="w-7 h-7 flex items-center justify-center bg-stone-700 hover:bg-amber-600 text-stone-300 hover:text-white rounded-full transition-colors cursor-pointer flex-shrink-0 mt-1"
          >
            <i className="ri-close-line text-sm"></i>
          </button>
        </div>

        {/* Categories */}
        <div className="p-5 border-b border-stone-700/50">
          <h3 className="text-xs font-semibold text-stone-400 uppercase tracking-widest mb-3">Filter</h3>
          <div className="space-y-1.5">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setActiveCategory(cat.key)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg transition-all duration-200 cursor-pointer text-sm ${
                  activeCategory === cat.key
                    ? 'bg-amber-600 text-white font-semibold'
                    : 'bg-stone-800 text-stone-300 hover:bg-stone-700 hover:text-white'
                }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                    activeCategory === cat.key ? 'bg-amber-700 text-amber-100' : 'bg-stone-700 text-stone-400'
                  }`}
                >
                  {counts[cat.key] ?? 0}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Business list */}
        <div className="flex-1 overflow-y-auto p-5 border-b border-stone-700/50">
          <h3 className="text-xs font-semibold text-stone-400 uppercase tracking-widest mb-3">Locations</h3>
          <div className="space-y-1.5">
            {filtered.map((b) => (
              <div
                key={b.id}
                className="w-full text-left px-3 py-2.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-300 hover:text-white transition-all duration-200 group"
              >
                <div className="flex items-center justify-between">
                  <button
                    onClick={() => handleSidebarClick(b)}
                    className="flex items-center space-x-2 flex-1 min-w-0 cursor-pointer"
                  >
                    <div
                      className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                      style={{ backgroundColor: MARKER_COLORS[b.type] || '#6B7280' }}
                    ></div>
                    <span className="text-sm font-medium truncate">{b.name}</span>
                  </button>
                  {/* Info button — opens full detail modal */}
                  <button
                    onClick={(e) => handleOpenModal(e, b)}
                    className="ml-2 w-6 h-6 flex items-center justify-center rounded-full bg-stone-700 hover:bg-amber-600 text-stone-400 hover:text-white transition-colors cursor-pointer flex-shrink-0 opacity-0 group-hover:opacity-100"
                    title="View details"
                  >
                    <i className="ri-information-line text-xs"></i>
                  </button>
                </div>
                <div className="text-xs text-stone-500 mt-0.5 pl-4">{b.municipality}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Legend */}
        <div className="p-5">
          <h3 className="text-xs font-semibold text-stone-400 uppercase tracking-widest mb-3">Legend</h3>
          <div className="space-y-2">
            {LEGEND.map((item) => (
              <div key={item.label} className="flex items-center space-x-3">
                <div
                  className="w-3.5 h-3.5 rounded-full border-2 border-white flex-shrink-0"
                  style={{ backgroundColor: item.color }}
                ></div>
                <span className="text-stone-300 text-xs">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <button
        onClick={() => setSidebarOpen((prev) => !prev)}
        className={`absolute z-[1200] flex items-center gap-2 rounded-full bg-amber-600 px-4 py-3 text-sm font-bold text-white shadow-lg transition-all duration-300 hover:bg-amber-700 cursor-pointer ${
          isDesktop
            ? sidebarOpen
              ? 'left-[18.5rem] top-4'
              : 'left-4 top-4'
            : 'left-4 top-4'
        }`}
      >
        <i className={`${sidebarOpen ? 'ri-arrow-left-s-line' : 'ri-menu-fold-line'} text-base`}></i>
        <span>{sidebarOpen ? 'Hide List' : 'Show List'}</span>
      </button>

      {/* Map container */}
      <div className="flex-1 relative">
        <div ref={mapRef} className="w-full h-full" />
        {/* Two-finger hint overlay — mobile only */}
        <div
          className={`pointer-events-none absolute inset-0 z-[1050] flex items-center justify-center transition-opacity duration-300 lg:hidden ${
            showTwoFingerHint ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div className="flex flex-col items-center gap-2 rounded-2xl bg-black/60 px-6 py-4 text-center backdrop-blur-sm">
            <i className="ri-hand-coin-line text-3xl text-white"></i>
            <span className="text-sm font-semibold text-white">Use two fingers to move the map</span>
          </div>
        </div>
      </div>

      {/* Custom popup styles */}
      <style>{`
        .bukidnon-popup .leaflet-popup-content-wrapper {
          padding: 0;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 10px 40px rgba(0,0,0,0.25);
        }
        .bukidnon-popup .leaflet-popup-content {
          margin: 0;
          width: auto !important;
        }
        .bukidnon-popup .leaflet-popup-tip-container {
          display: none;
        }
      `}</style>
    </section>
  );
}
