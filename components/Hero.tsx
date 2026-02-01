
import React from 'react';
import { motion } from 'framer-motion';

export const Hero: React.FC = () => {
  return (
    <div className="relative min-h-screen flex items-center justify-center pt-24 px-6 overflow-hidden">
      {/* Background patterns */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-orange-50/40 -skew-x-12 transform origin-top translate-x-32 hidden lg:block" />
      <div className="absolute -bottom-48 -left-48 w-96 h-96 bg-blue-50/50 rounded-full blur-3xl" />
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-100/50 border border-orange-200 text-[#FF5722] text-xs font-bold tracking-widest uppercase mb-8">
            <span className="w-2 h-2 rounded-full bg-[#FF5722] animate-pulse" />
            Direct Import: 2025 Stock
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold leading-[1.1] mb-6 text-gray-900 tracking-tight">
            Premium Tech.<br />
            <span className="text-[#FF5722]">Elite</span> Standards.
          </h1>
          <p className="text-gray-600 text-lg md:text-xl max-w-lg mb-10 leading-relaxed font-medium">
            The #1 source for 10/10 condition used laptops in Hyderabad. Authorized stock from USA/UK for students and pros.
          </p>
          <div className="flex flex-wrap gap-5">
            <motion.a
              href="#inventory"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gray-900 text-white px-10 py-4 rounded-2xl font-bold text-lg shadow-xl shadow-gray-200 text-center transition-all"
            >
              See Available Models
            </motion.a>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-gray-900 border-2 border-gray-100 px-10 py-4 rounded-2xl font-bold text-lg hover:bg-gray-50 transition-colors shadow-sm text-center"
            >
              Get Custom Quote
            </motion.a>
          </div>
          
          <div className="mt-14 flex items-center gap-12 border-t border-gray-100 pt-8">
            <div className="flex flex-col">
              <span className="text-2xl font-black text-gray-900">1000+</span>
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Units Sold</span>
            </div>
            <div className="w-px h-10 bg-gray-100" />
            <div className="flex flex-col">
              <span className="text-2xl font-black text-gray-900">100%</span>
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Original Stock</span>
            </div>
            <div className="w-px h-10 bg-gray-100" />
            <div className="flex flex-col">
              <span className="text-2xl font-black text-gray-900">7-Day</span>
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Warranty</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative"
        >
          <div className="absolute -inset-10 bg-orange-500/5 blur-[100px] rounded-full" />
          <div className="relative rounded-[50px] overflow-hidden shadow-[0_40px_100px_-20px_rgba(0,0,0,0.15)] border-[12px] border-white group">
            <img 
              src="https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=1200" 
              alt="Elite Business Laptop Display" 
              className="w-full h-auto transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-60" />
            <div className="absolute bottom-10 left-10 right-10 flex justify-between items-end text-white">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.3em] mb-2 text-orange-400">Featured Series</p>
                <h3 className="text-3xl font-black">HP EliteBook x360</h3>
              </div>
              <div className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-xl border border-white/20">
                <p className="text-xs font-bold">Imported Stock</p>
              </div>
            </div>
          </div>
          
          <motion.div 
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-8 -right-8 bg-[#FF5722] text-white p-6 rounded-3xl shadow-2xl z-20"
          >
             <p className="font-black text-2xl">A++</p>
             <p className="text-[10px] font-bold opacity-80 uppercase tracking-widest">Grade Condition</p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};
