
import React from 'react';
import { motion } from 'framer-motion';

const laptops = [
  {
    name: "HP Elitebook 1030 x360 G3",
    desc: "Intel Core i5 8th Gen | 8GB RAM | 256GB SSD | 13.3\" Touch Screen",
    image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&q=80&w=800",
    price: "PKR 98,000",
    badge: "10/10 Fresh"
  },
  {
    name: "Dell Latitude 5490",
    desc: "Core i7 8th Gen | 16GB RAM | 512GB SSD | Professional Build",
    image: "https://images.unsplash.com/photo-1544006659-f0b21f04cb1d?auto=format&fit=crop&q=80&w=800",
    price: "PKR 75,000",
    badge: "Business Grade"
  },
  {
    name: "Lenovo ThinkPad X1 Carbon",
    desc: "Core i7 8th Gen | 16GB RAM | 512GB SSD | Ultra Lightweight",
    image: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&q=80&w=800",
    price: "PKR 115,000",
    badge: "Premium Stock"
  },
  {
    name: "HP ZBook Workstation",
    desc: "Core i7 8th Gen | 32GB RAM | 512GB SSD | Dedicated GPU",
    image: "https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?auto=format&fit=crop&q=80&w=800",
    price: "PKR 135,000",
    badge: "Powerful"
  },
  {
    name: "Surface Pro 6 Bundle",
    desc: "Core i5 8th Gen | 8GB | 256GB | Includes Keyboard & Charger",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=800",
    price: "PKR 85,000",
    badge: "Student Pick"
  },
  {
    name: "Dell Latitude 7490",
    desc: "Core i5 8th Gen | 8GB RAM | 256GB SSD | Business Class",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&q=80&w=800",
    price: "PKR 65,000",
    badge: "Best Value"
  },
  {
    name: "HP EliteBook 840 G5",
    desc: "Core i5 8th Gen | 8GB RAM | 256GB SSD | Silver Aluminum",
    image: "https://images.unsplash.com/photo-1511385348-a52b4a160dc2?auto=format&fit=crop&q=80&w=800",
    price: "PKR 78,000",
    badge: "Top Seller"
  },
  {
    name: "ThinkPad T480s Slim",
    desc: "Core i5 8th Gen | 16GB RAM | 256GB SSD | Durable Tech",
    image: "https://images.unsplash.com/photo-1585241936939-be4099591252?auto=format&fit=crop&q=80&w=800",
    price: "PKR 72,000",
    badge: "Verified"
  }
];

export const Inventory: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="text-center mb-20">
        <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-6 tracking-tight">Available Stock</h2>
        <p className="text-gray-500 max-w-2xl mx-auto font-medium text-lg leading-relaxed">
          Premium Grade-A laptops imported directly from USA and UK. 
          10/10 Cosmetic condition with verified hardware.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {laptops.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -10 }}
            className="group bg-white rounded-[40px] overflow-hidden border border-gray-100 shadow-xl shadow-gray-200/20 flex flex-col h-full"
          >
            <div className="relative h-56 overflow-hidden bg-gray-50">
              <img 
                src={item.image} 
                alt={item.name} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                loading="lazy"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&q=80&w=800";
                }}
              />
              <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md px-3 py-1 rounded-xl text-[9px] font-black text-[#FF5722] uppercase tracking-[0.2em] border border-white/20">
                {item.badge}
              </div>
            </div>
            <div className="p-8 flex flex-col flex-grow">
              <h3 className="text-lg font-black text-gray-900 mb-2 group-hover:text-[#FF5722] transition-colors line-clamp-1">
                {item.name}
              </h3>
              <p className="text-gray-500 text-xs mb-6 font-medium line-clamp-2 leading-relaxed flex-grow">
                {item.desc}
              </p>
              <div className="flex justify-between items-center pt-6 border-t border-gray-50">
                <span className="text-xl font-black text-gray-900">{item.price}</span>
                <motion.a 
                  href={`https://wa.me/923330368244?text=Hi KS Technologies! I want to buy the ${item.name} for ${item.price}`}
                  target="_blank"
                  whileHover={{ scale: 1.1 }}
                  className="bg-gray-900 text-white p-3.5 rounded-[18px] hover:bg-[#FF5722] transition-all shadow-lg shadow-gray-200"
                  aria-label={`Buy ${item.name}`}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </motion.a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
      
      <div className="mt-20 text-center">
        <motion.a 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          href="https://wa.me/923330368244"
          target="_blank"
          className="inline-flex items-center gap-4 px-12 py-5 bg-[#25D366] text-white rounded-[32px] font-black text-xl hover:shadow-2xl hover:shadow-green-500/20 transition-all"
        >
          Explore Full Price List
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
        </motion.a>
      </div>
    </div>
  );
};
