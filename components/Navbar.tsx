
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface NavbarProps {
  onOrderClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOrderClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
      isScrolled ? 'backdrop-blur-md bg-white/95 border-b border-gray-100 py-3 shadow-sm' : 'bg-transparent py-6'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-3 group">
          <div className="w-10 h-10 bg-[#FF5722] rounded-xl flex items-center justify-center font-extrabold text-xl text-white shadow-lg shadow-orange-500/20 group-hover:rotate-12 transition-transform">
            KS
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-xl font-black tracking-tight text-gray-900">
              TECHNOLOGIES
            </span>
            <span className="text-[10px] font-bold text-[#FF5722] tracking-widest uppercase">Hyderabad</span>
          </div>
        </a>

        {/* Action Button - Functional popup trigger */}
        <div className="flex items-center gap-4">
          <motion.button
            onClick={onOrderClick}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex bg-[#FF5722] text-white px-7 py-2.5 rounded-xl font-black text-[11px] tracking-widest shadow-xl shadow-orange-500/20 transition-all items-center gap-2 uppercase"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
            </svg>
            Order Now
          </motion.button>
        </div>
      </div>
    </nav>
  );
};
