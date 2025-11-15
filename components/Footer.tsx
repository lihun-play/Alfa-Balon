
import React from 'react';
import { NAV_LINKS } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-800 text-white py-12">
      <div className="container mx-auto px-6 text-center">
        <h3 className="text-2xl font-bold mb-2">Alfa Balon</h3>
        <p className="text-gray-400 mb-6">Vendor Balon Dekorasi & Promosi Terbaik di Indonesia.</p>
        <div className="flex justify-center space-x-6 mb-8">
          {NAV_LINKS.map(link => (
            <a key={link.href} href={link.href} className="text-gray-300 hover:text-white transition-colors">{link.label}</a>
          ))}
        </div>
        <div className="border-t border-gray-700 pt-6">
          <p className="text-gray-500">
            &copy; {new Date().getFullYear()} Alfa Balon. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
