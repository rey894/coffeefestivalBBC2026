import { useState, useEffect } from 'react';
import bcfLogoBrown from '@/assets/BCF-logo-brown.png';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Activities', href: '#activities' },
  { label: 'Coffee Map', href: '#map' },
  { label: 'Directory', href: '#farms' },
];

const registerUrl = 'https://coffee.bukidnon.biz/register';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'backdrop-blur-md border-b border-forest-600/30'
          : 'bg-transparent'
      }`}
      style={scrolled ? { backgroundColor: '#582f1e' } : {}}
    >
      <div className="container mx-auto px-4 sm:px-6 md:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#home" className="flex items-center space-x-3 cursor-pointer">
        
            <img
              src={bcfLogoBrown}
              alt="Bukidnon Coffee Festival"
              className="h-12 w-auto object-contain brightness-0 invert"
            />
       
            <div className="text-white">
              <div className="text-sm sm:text-base font-bold tracking-wide leading-tight">BUKIDNON</div>
              <div className="text-xs text-sage-300 tracking-widest leading-tight">COFFEE FESTIVAL</div>
            </div>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-white/90 hover:text-orange-300 text-sm font-medium tracking-wide transition-all duration-300 relative group whitespace-nowrap"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-orange-400 group-hover:w-full transition-all duration-300"></span>
              </a>
            ))}
            <a
              href={registerUrl}
              className="px-5 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-full text-sm font-bold tracking-wide transition-all duration-300 whitespace-nowrap cursor-pointer"
            >
              Register
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden p-2 rounded-lg text-white hover:bg-white/10 transition-colors duration-300 cursor-pointer"
            onClick={() => setMobileOpen(!mobileOpen)}
            title={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            <i className={`${mobileOpen ? 'ri-close-line' : 'ri-menu-line'} text-2xl`}></i>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-forest-700/98 backdrop-blur-md border-t border-forest-600/30 px-6 py-4 max-h-screen overflow-y-auto">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block py-3 text-white/90 hover:text-orange-300 text-sm font-medium tracking-wide transition-colors duration-300"
            >
              {link.label}
            </a>
          ))}
          <a
            href={registerUrl}
            onClick={() => setMobileOpen(false)}
            className="block mt-3 text-center py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-full text-sm font-bold transition-colors duration-300 whitespace-nowrap cursor-pointer"
          >
            Register
          </a>
        </div>
      )}
    </nav>
  );
}
