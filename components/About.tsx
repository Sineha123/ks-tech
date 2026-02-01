
import React from 'react';
import { motion } from 'framer-motion';

export const About: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
      <div className="order-2 lg:order-1">
        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-8 leading-tight">
          Your Trusted Tech Hub in <br />
          <span className="text-[#FF5722]">Hyderabad</span>
        </h2>
        <p className="text-gray-600 text-lg mb-10 leading-relaxed font-medium">
          Located on the 1st floor of Tayyab Complex, Saddar, KS Technologies is dedicated to providing high-quality used laptops at unbeatable prices. We believe that everyone should have access to high-performance computing without paying full price for a new machine.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="p-8 bg-white border border-gray-100 rounded-[32px] shadow-lg shadow-gray-100/50">
            <h4 className="font-extrabold text-gray-900 mb-2">Shop Address</h4>
            <p className="text-sm text-gray-500 font-medium">Shop No 22, Tayyab Complex 1st Floor, Saddar Hyderabad.</p>
          </div>
          <div className="p-8 bg-white border border-gray-100 rounded-[32px] shadow-lg shadow-gray-100/50">
            <h4 className="font-extrabold text-gray-900 mb-2">Check Warranty</h4>
            <p className="text-sm text-gray-500 font-medium">Dedicated check warranty provided on all our premium devices.</p>
          </div>
        </div>
        <div className="mt-10 flex items-center gap-4">
           <a href="https://wa.me/923330368244" className="px-8 py-4 bg-[#25D366] text-white rounded-2xl font-bold flex items-center gap-2 shadow-xl shadow-green-100">
             <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
             Message on WhatsApp
           </a>
        </div>
      </div>

      <div className="order-1 lg:order-2 relative h-[600px] rounded-[48px] overflow-hidden group shadow-2xl border-4 border-white">
        <img 
          src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200" 
          alt="Store View" 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/40 via-transparent to-transparent" />
        {/* Real address badge */}
        <div className="absolute top-10 right-10 bg-white/90 backdrop-blur-md p-6 rounded-3xl border border-white/20 shadow-2xl max-w-xs">
           <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-[#FF5722] rounded-xl flex items-center justify-center text-white">
                 <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
              </div>
              <h4 className="font-extrabold text-gray-900">Tayyab Complex</h4>
           </div>
           <p className="text-xs text-gray-500 font-bold uppercase tracking-widest leading-relaxed">
             Shop No 22, 1st Floor, Saddar Hyderabad.
           </p>
        </div>
      </div>
    </div>
  );
};
