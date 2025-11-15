
import React, { useState, useEffect } from 'react';
import { NAV_LINKS } from '../constants';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md' : 'bg-transparent'}`}>
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <a href="#home" className={`text-2xl font-bold transition-colors ${isScrolled ? 'text-red-600' : 'text-white'}`}>
          Alfa Balon
        </a>
        <nav className="hidden md:flex items-center space-x-8">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className={`text-base font-medium transition-colors hover:text-red-500 ${isScrolled ? 'text-gray-700' : 'text-white'}`}>
              {link.label}
            </a>
          ))}
        </nav>
        <a href="#kontak" className={`hidden md:inline-block bg-red-600 text-white font-semibold py-2 px-6 rounded-full hover:bg-red-700 transition-colors`}>
            Hubungi Kami
        </a>
        <div className="md:hidden">
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className={`focus:outline-none ${isScrolled ? 'text-gray-800' : 'text-white'}`}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"}></path>
            </svg>
          </button>
        </div>
      </div>
      {isMenuOpen && (
        <div className="md:hidden bg-white text-gray-800">
          <nav className="flex flex-col items-center py-4 space-y-4">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setIsMenuOpen(false)} className="text-lg font-medium hover:text-red-500 transition-colors">
                {link.label}
              </a>
            ))}
            <a href="#kontak" onClick={() => setIsMenuOpen(false)} className="bg-red-600 text-white font-semibold py-2 px-6 rounded-full hover:bg-red-700 transition-colors">
              Hubungi Kami
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
