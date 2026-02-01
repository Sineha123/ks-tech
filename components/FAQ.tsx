
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const faqs = [
  {
    q: "Where exactly is your shop located?",
    a: "We are located at Shop No 22, 1st Floor, Tayyab Complex, Saddar Hyderabad. It's easily accessible from the main Saddar market area."
  },
  {
    q: "What is your check warranty policy?",
    a: "We offer a dedicated check warranty period for all laptops. This gives you peace of mind to test the battery, performance, and hardware at home."
  },
  {
    q: "Do you deliver to other cities in Pakistan?",
    a: "Yes, we provide nationwide delivery with safe packing. Contact us on WhatsApp for shipping rates and details."
  },
  {
    q: "Are the prices negotiable?",
    a: "We offer the most competitive rates in Hyderabad for premium quality stock. While we maintain firm prices for quality assurance, we always try to give the best package to our regular customers."
  }
];

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="max-w-4xl mx-auto px-6">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">Common Questions</h2>
        <p className="text-gray-500 font-medium">Clear answers for our valued customers.</p>
      </div>

      <div className="space-y-6">
        {faqs.map((faq, i) => (
          <div key={i} className={`rounded-[28px] overflow-hidden transition-all border ${openIndex === i ? 'border-[#FF5722] bg-orange-50/20' : 'border-gray-100 bg-white shadow-sm'}`}>
            <button
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              className="w-full flex items-center justify-between p-8 text-left"
            >
              <span className={`font-extrabold text-lg ${openIndex === i ? 'text-[#FF5722]' : 'text-gray-900'}`}>{faq.q}</span>
              <motion.span
                animate={{ rotate: openIndex === i ? 180 : 0 }}
                className={`${openIndex === i ? 'text-[#FF5722]' : 'text-gray-400'}`}
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M6 9l6 6 6-6"/></svg>
              </motion.span>
            </button>
            <AnimatePresence>
              {openIndex === i && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="px-8 pb-8 text-gray-600 font-medium leading-relaxed"
                >
                  {faq.a}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </div>
  );
};
