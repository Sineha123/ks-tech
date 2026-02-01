
import React, { useState } from 'react';
import { motion } from 'framer-motion';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', phone: '', model: '', message: '' });
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate sending
    const text = `Hi KS Technologies! My name is ${formData.name}. I am looking for ${formData.model}. ${formData.message}. Call me at ${formData.phone}`;
    window.open(`https://wa.me/923330368244?text=${encodeURIComponent(text)}`, '_blank');
    setIsSent(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
        <div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-8 leading-tight tracking-tight">
            Ready to <span className="text-[#FF5722]">Upgrade</span>?<br />
            Let's Talk.
          </h2>
          <p className="text-gray-500 text-lg mb-12 font-medium leading-relaxed">
            Have questions about a specific model or looking for something we don't have listed? 
            Fill out the form or reach us directly via the contact details below.
          </p>
          
          <div className="space-y-8">
            <div className="flex items-center gap-6 p-8 rounded-[32px] bg-gray-50 border border-gray-100">
              <div className="w-14 h-14 bg-[#FF5722] rounded-2xl flex items-center justify-center text-white shadow-lg shadow-orange-500/20">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.81 12.81 0 00.62 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.62A2 2 0 0122 16.92z"/></svg>
              </div>
              <div>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Call Us Directly</p>
                <p className="text-2xl font-black text-gray-900">0333-0368244</p>
              </div>
            </div>

            <div className="flex items-center gap-6 p-8 rounded-[32px] bg-gray-50 border border-gray-100">
              <div className="w-14 h-14 bg-[#2979FF] rounded-2xl flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
              </div>
              <div>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Email Inquiry</p>
                <p className="text-2xl font-black text-gray-900">ks.tech.hyd@gmail.com</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gray-50 border border-gray-100 rounded-[50px] p-10 md:p-14 relative overflow-hidden shadow-2xl shadow-gray-200/50">
          <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          
          <h3 className="text-2xl font-black text-gray-900 mb-8">Inquiry Form</h3>
          
          <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2 ml-1">Full Name</label>
                <input 
                  required
                  type="text" 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-white border border-gray-200 rounded-2xl px-6 py-4 outline-none focus:border-[#FF5722] transition-colors font-bold text-gray-900"
                  placeholder="Ali Khan"
                />
              </div>
              <div>
                <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2 ml-1">Phone Number</label>
                <input 
                  required
                  type="tel" 
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  className="w-full bg-white border border-gray-200 rounded-2xl px-6 py-4 outline-none focus:border-[#FF5722] transition-colors font-bold text-gray-900"
                  placeholder="0300-1234567"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2 ml-1">Laptop Model Interested In</label>
              <input 
                type="text" 
                value={formData.model}
                onChange={(e) => setFormData({...formData, model: e.target.value})}
                className="w-full bg-white border border-gray-200 rounded-2xl px-6 py-4 outline-none focus:border-[#FF5722] transition-colors font-bold text-gray-900"
                placeholder="HP Elitebook 1030 x360"
              />
            </div>

            <div>
              <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2 ml-1">Your Message</label>
              <textarea 
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                className="w-full bg-white border border-gray-200 rounded-2xl px-6 py-4 outline-none focus:border-[#FF5722] transition-colors font-bold text-gray-900 resize-none"
                placeholder="Hi, I am looking for a laptop for my university work..."
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full bg-[#FF5722] text-white py-5 rounded-2xl font-black text-lg shadow-xl shadow-orange-500/20 uppercase tracking-widest flex items-center justify-center gap-3"
            >
              Send via WhatsApp
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </motion.button>
            
            {isSent && (
              <p className="text-center text-green-500 font-bold text-sm">Thank you! Opening WhatsApp...</p>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};
