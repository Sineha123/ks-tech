
import React from 'react';
import { motion } from 'framer-motion';

export const SpecsPanel: React.FC = () => {
  const highlights = [
    { title: "Processor Performance", detail: "Intel Core i5 & i7 8th to 11th Generation CPUs for smooth multitasking and zero lag." },
    { title: "Display Tech", detail: "Full HD (1920x1080) IPS panels with high color accuracy, perfect for designers and students." },
    { title: "Memory & Storage", detail: "High-speed NVMe SSDs (256GB/512GB) and DDR4 RAM (8GB/16GB) as standard across all models." },
    { title: "Battery Health", detail: "Every unit is tested to ensure a minimum of 3-5 hours of battery backup under normal usage." },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
      <div className="relative rounded-[48px] overflow-hidden shadow-2xl border-8 border-white group h-[500px]">
        <img 
          src="https://images.unsplash.com/photo-1555617766-c94804975da3?auto=format&fit=crop&q=80&w=1000" 
          alt="Technical Specs Internal" 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-[#FF5722]/5 mix-blend-multiply" />
        <div className="absolute bottom-10 left-10 p-8 bg-white/90 backdrop-blur-md rounded-3xl border border-white/20 shadow-2xl">
           <h4 className="text-2xl font-black text-gray-900 mb-2">Technical Rig</h4>
           <p className="text-xs font-bold text-[#FF5722] uppercase tracking-widest">KS Certified Tech</p>
        </div>
      </div>

      <div>
        <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-8 leading-tight tracking-tight">
          Proper Tech. <br />
          <span className="text-[#FF5722]">Verified Specs.</span>
        </h2>
        <div className="space-y-8">
          {highlights.map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="flex gap-6 items-start"
            >
              <div className="w-12 h-12 flex-shrink-0 bg-gray-900 rounded-2xl flex items-center justify-center text-white font-bold text-lg">
                0{idx + 1}
              </div>
              <div>
                <h4 className="font-black text-xl text-gray-900 mb-2">{item.title}</h4>
                <p className="text-gray-500 font-medium leading-relaxed">{item.detail}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
