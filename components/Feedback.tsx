
import React from 'react';

const reviews = [
  {
    user: "@ali_khan_tech",
    text: "Bought a ThinkPad T480s. Condition is 10/10 like they said in the reel. Best rates in Tayyab Complex. Highly recommended!",
    tag: "Verified Buyer",
    rating: 5
  },
  {
    user: "@creative_studio_hyd",
    text: "Needed a heavy workstation for editing. The ZBook performance is beast mode. Battery backup is exactly as promised. Thanks KS!",
    tag: "HP ZBook",
    rating: 5
  },
  {
    user: "@student_life_pk",
    text: "Authentic machines. Condition is amazing for used stock. The 360 hinge on the x360 is solid. Best shop for students.",
    tag: "Dell Latitude",
    rating: 5
  },
  {
    user: "@hamza_ghouri",
    text: "Best customer service. They helped me choose the right laptop for my coding needs. Genuine stock in Saddar Hyderabad.",
    tag: "MacBook Pro",
    rating: 5
  }
];

export const Feedback: React.FC = () => {
  return (
    <div className="py-10">
      <div className="max-w-7xl mx-auto px-6 mb-16">
        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 text-center lg:text-left">
          What Our <span className="text-[#FF5722]">Community</span> Says
        </h2>
        <div className="w-20 h-1 bg-[#FF5722] mx-auto lg:mx-0 rounded-full" />
      </div>

      <div className="flex gap-10 overflow-hidden select-none">
        <div className="flex gap-10 animate-marquee py-6">
          {[...reviews, ...reviews, ...reviews].map((rev, i) => (
            <div
              key={i}
              className="flex-shrink-0 w-[380px] p-10 rounded-[40px] bg-white border border-gray-100 shadow-xl shadow-gray-200/50 hover:border-[#FF5722]/30 transition-all group"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 rounded-2xl bg-orange-50 flex items-center justify-center text-[#FF5722] border border-orange-100 group-hover:bg-[#FF5722] group-hover:text-white transition-colors">
                   <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><polyline points="17 11 19 13 23 9"/></svg>
                </div>
                <div>
                  <h4 className="font-extrabold text-gray-900">{rev.user}</h4>
                  <div className="flex gap-0.5">
                    {[...Array(rev.rating)].map((_, j) => (
                      <span key={j} className="text-[#FF5722] text-xs">★</span>
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-gray-600 font-medium leading-relaxed mb-8 italic text-lg">
                "{rev.text}"
              </p>
              <div className="flex justify-between items-center">
                <span className="text-[11px] uppercase tracking-[0.2em] font-black text-gray-400">
                   {rev.tag}
                </span>
                <span className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center border border-gray-100">
                   <svg className="w-4 h-4 text-[#FF5722]" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
