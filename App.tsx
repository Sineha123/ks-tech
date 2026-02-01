
import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Quality } from './components/Quality';
import { Inventory } from './components/Inventory';
import { FeaturedProduct } from './components/FeaturedProduct';
import { SpecsPanel } from './components/SpecsPanel';
import { About } from './components/About';
import { Feedback } from './components/Feedback';
import { FAQ } from './components/FAQ';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { OrderModal } from './components/OrderModal';

const App: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white soft-grid selection:bg-[#FF5722] selection:text-white">
      <Navbar onOrderClick={() => setIsModalOpen(true)} />
      
      <main>
        <section id="home" className="hero-gradient">
          <Hero />
        </section>

        <section id="featured">
          <FeaturedProduct />
        </section>
        
        <section id="quality" className="py-24 bg-white">
          <Quality />
        </section>

        <section id="specs" className="py-24 bg-gray-50/50">
          <SpecsPanel />
        </section>

        <section id="inventory" className="py-24 bg-white">
          <Inventory />
        </section>

        <section id="feedback" className="py-24 overflow-hidden bg-gray-50/50">
          <Feedback />
        </section>

        <section id="about" className="py-24 bg-white border-t border-gray-100">
          <About />
        </section>

        <section id="contact" className="py-24 bg-gray-50/30">
          <Contact />
        </section>

        <section id="faq" className="py-24 bg-white">
          <FAQ />
        </section>
      </main>
      
      <Footer />

      <OrderModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
};

export default App;
