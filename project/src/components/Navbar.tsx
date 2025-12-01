import { useState } from 'react';
import { Wrench, Euro, HelpCircle, MapPin, Info, Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: 'sluzby', label: 'Služby', icon: <Wrench className="w-5 h-5" />, highlight: false, href: '/#sluzby' },
    { id: 'cennik', label: 'Cenník', icon: <Euro className="w-5 h-5" />, highlight: false, href: '/#cennik' },
    { id: 'tipy', label: '10 tipov ZADARMO', icon: null, highlight: true, href: '/tipy' },
    { id: 'ako-funguje', label: 'Ako to funguje', icon: <HelpCircle className="w-5 h-5" />, highlight: false, href: '/#ako-funguje' },
    { id: 'kontakt', label: 'Kontakt', icon: <MapPin className="w-5 h-5" />, highlight: false, href: '/#kontakt' },
    { id: 'pravne-informacie', label: 'Právne informácie', icon: <Info className="w-5 h-5" />, highlight: false, href: '/#pravne-informacie' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-blue-900 via-blue-800 to-blue-900 shadow-md backdrop-blur-sm bg-opacity-90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <a href="/" className="text-white font-bold text-xl">
            Fixanto
          </a>

          {/* Desktop menu */}
          <div className="hidden md:flex space-x-4">
            {navItems.map(({ id, label, icon, highlight, href }) => (
              <a
                key={id}
                href={href}
                className={`
                  flex items-center gap-2 px-5 py-2 rounded-full font-semibold shadow-lg transition-all duration-300
                  ${highlight
                    ? 'bg-yellow-400 text-blue-900 hover:bg-yellow-300 hover:scale-110 animate-pulse'
                    : 'bg-blue-700 hover:bg-blue-600 text-white hover:scale-105'
                  }
                `}
              >
                {icon}
                {label}
              </a>
            ))}
          </div>

          {/* Mobile hamburger */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white focus:outline-none"
              aria-label="Menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-blue-900 border-t border-blue-700">
          <div className="flex flex-col space-y-2 px-4 py-3">
            {navItems.map(({ id, label, icon, highlight, href }) => (
              <a
                key={id}
                href={href}
                onClick={() => setIsOpen(false)}
                className={`
                  flex items-center gap-3 w-full px-3 py-2 rounded-lg font-semibold transition-all
                  ${highlight
                    ? 'bg-yellow-400 text-blue-900 hover:bg-yellow-300'
                    : 'bg-blue-800 hover:bg-blue-700 text-white'
                  }
                `}
              >
                {icon}
                {label}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}