import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Anchor, Star } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Início', path: '/' },
  { label: 'Destaque', path: '/highlight', special: true },
  { label: 'Iates & Lanchas', path: '/yachts' },
  { label: 'Jet Skis', path: '/jetskis' },
  { label: 'Experiências', path: '/experiences' },
  { label: 'Contato', path: '/contact' },
];

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-500 ${
        isScrolled || mobileMenuOpen
          ? 'bg-luxury-black/90 backdrop-blur-md py-4 border-b border-white/10'
          : 'bg-transparent py-8'
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <NavLink to="/" className="flex items-center gap-3 group">
          <div className="p-2 border border-luxury-gold/30 rounded-full group-hover:border-luxury-gold transition-colors duration-500">
             <Anchor className="text-luxury-gold h-6 w-6" />
          </div>
          <div className="flex flex-col">
            <span className="font-serif text-xl tracking-widest text-white uppercase leading-none">
              Santa Cristina
            </span>
            <span className="text-[0.6rem] tracking-[0.3em] text-gray-400 uppercase">
              Luxury Group
            </span>
          </div>
        </NavLink>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-10 items-center">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `text-sm tracking-widest uppercase transition-all duration-300 relative group flex items-center gap-2 ${
                  isActive ? 'text-luxury-gold' : item.special ? 'text-luxury-gold/80 hover:text-luxury-gold' : 'text-gray-300 hover:text-white'
                }`
              }
            >
              {item.special && <Star size={12} className="fill-current" />}
              {item.label}
              <span className={`absolute -bottom-2 left-0 h-[1px] bg-luxury-gold transition-all duration-300 group-hover:w-full ${item.special ? 'w-full opacity-50' : 'w-0'}`} />
            </NavLink>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-white"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden absolute top-full left-0 w-full bg-luxury-black/95 backdrop-blur-xl border-b border-white/10 overflow-hidden transition-all duration-500 ease-in-out ${
          mobileMenuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="flex flex-col items-center py-12 gap-8">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `text-lg font-serif tracking-widest uppercase flex items-center gap-2 ${
                  isActive ? 'text-luxury-gold' : 'text-white'
                }`
              }
            >
              {item.special && <Star size={16} />}
              {item.label}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
};