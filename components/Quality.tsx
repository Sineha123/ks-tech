
import React from 'react';
import { motion } from 'framer-motion';

const features = [
  {
    title: "A+ Condition",
    desc: "Every machine is selected for its aesthetic and functional integrity. We don't sell rough stock.",
    icon: (
      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
      </svg>
    ),
    color: "#FF5722"
  },
  {
    title: "Rigorous Testing",
    desc: "From battery health to display pixels, everything is checked before it enters our display shelves.",
    icon: (
      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    color: "#2979FF"
  },
  {
    title: "Price Match",
    desc: "Premium devices don't have to break the bank. We offer the most competitive rates in Tayyab Complex.",
    icon: (
      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    color: "#10b981"
  }
];

export const Quality: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="flex flex-col md:flex-row items-center justify-between mb-20 gap-8">
        <div className="max-w-xl">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">
            The Gold Standard in <br />
            <span className="text-[#FF5722]">Used Technology</span>
          </h2>
          <p className="text-gray-500 font-medium">
            We don't just sell laptops; we provide reliable tools for your success. Our check warranty ensures your peace of mind.
          </p>
        </div>
        <div className="bg-gray-100 p-1 rounded-2xl flex">
          <button className="px-6 py-3 bg-white shadow-sm rounded-xl font-bold text-gray-900 text-sm">Quality</button>
          <button className="px-6 py-3 text-gray-500 font-bold text-sm hover:text-gray-900 transition-colors">Process</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {features.map((f, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="p-10 rounded-[32px] bg-white border border-gray-100 shadow-xl shadow-gray-100/50 hover:shadow-2xl transition-all group"
          >
            <div className="w-14 h-14 rounded-2xl mb-8 flex items-center justify-center transition-transform group-hover:scale-110" style={{ backgroundColor: f.color }}>
              {f.icon}
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">{f.title}</h3>
            <p className="text-gray-500 leading-relaxed font-medium">
              {f.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
