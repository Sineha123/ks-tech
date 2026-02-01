
import React from 'react';
import { motion } from 'framer-motion';

export const FeaturedProduct: React.FC = () => {
  const specs = [
    { label: 'Processor', val: 'Intel Core i5-8250U (8th Gen)', icon: '⚡' },
    { label: 'RAM', val: '8 GB LPDDR3 (Soldered)', icon: '🧠' },
    { label: 'Storage', val: '256 GB NVMe M.2 SSD', icon: '💾' },
    { label: 'Display', val: '13.3" FHD Touch (360° Hinge)', icon: '🖥️' },
    { label: 'Weight', val: '~1.25 kg (Light & Portable)', icon: '⚖️' },
    { label: 'Condition', val: '10/10 Excellent Condition', icon: '⭐' },
  ];

  return (
    <section id="featured" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <div className="order-2 lg:order-1">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">
            Hot Deal: <span className="text-[#FF5722]">HP Elitebook 1030 x360 G3</span>
          </h2>
          <p className="text-gray-500 font-medium text-lg mb-10 leading-relaxed">
            The ultimate productivity machine. 360-degree rotation, backlit keyboard, and military-grade durability. Perfect for students and business professionals.
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
            {specs.map((spec) => (
              <div key={spec.label} className="flex items-start gap-4 p-5 rounded-2xl bg-gray-50 border border-gray-100 group hover:border-[#FF5722] transition-colors">
                <span className="text-2xl">{spec.icon}</span>
                <div>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{spec.label}</p>
                  <p className="text-sm font-bold text-gray-900">{spec.val}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-6">
            <div className="bg-orange-50 px-8 py-4 rounded-2xl border border-orange-100">
               <p className="text-xs font-bold text-[#FF5722] uppercase tracking-widest mb-1">Price</p>
               <p className="text-3xl font-black text-gray-900">PKR 98,000</p>
            </div>
            <motion.a
              href="https://wa.me/923330368244"
              target="_blank"
              whileHover={{ scale: 1.05 }}
              className="bg-[#FF5722] text-white px-10 py-5 rounded-2xl font-bold text-lg shadow-xl shadow-orange-500/20"
            >
              Order via WhatsApp
            </motion.a>
          </div>
        </div>

        <div className="order-1 lg:order-2 grid grid-cols-2 gap-4">
          <motion.div 
            whileHover={{ y: -10 }}
            className="rounded-[32px] overflow-hidden border-4 border-white shadow-xl rotate-[-2deg]"
          >
            <img 
              src="https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=800" 
              alt="HP x360 Front View" 
              className="w-full h-64 object-cover"
              onError={(e) => (e.currentTarget.src = 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&q=80&w=800')}
            />
          </motion.div>
          <motion.div 
             whileHover={{ y: -10 }}
             className="rounded-[32px] overflow-hidden border-4 border-white shadow-xl translate-y-12 rotate-[2deg]"
          >
            <img 
              src="https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?auto=format&fit=crop&q=80&w=800" 
              alt="HP Elitebook Display View" 
              className="w-full h-64 object-cover"
              onError={(e) => (e.currentTarget.src = 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=800')}
            />
          </motion.div>
          <div className="col-span-2 text-center mt-20 italic text-gray-400 font-medium">
             "Accessories Included: Original HP Type-C Charger"
          </div>
        </div>
      </div>
    </section>
  );
};
