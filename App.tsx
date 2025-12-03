import React, { useEffect, useState } from 'react';
import Hero from './components/Hero';
import LootSection from './components/LootSection';
import ExtractionLoop from './components/ExtractionLoop';
import Footer from './components/Footer';
import Button from './components/Button';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from './constants';

const App: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-arc-orange selection:text-black">
      {/* Navigation */}
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-black/90 backdrop-blur-md border-b border-white/10 py-4' : 'bg-transparent py-6'
        }`}
      >
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="text-xl font-black tracking-tighter z-50">
            ARC <span className="text-arc-orange">RAIDERS</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map(link => (
              <a 
                key={link.label} 
                href={link.href} 
                className="text-sm font-mono font-bold uppercase tracking-widest hover:text-arc-orange transition-colors"
              >
                {link.label}
              </a>
            ))}
            <Button variant="primary" className="py-2 px-4 text-sm">
              Inscrever-se
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden z-50 text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        <div className={`fixed inset-0 bg-black flex flex-col items-center justify-center gap-8 transition-transform duration-300 md:hidden ${mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
           {NAV_LINKS.map(link => (
              <a 
                key={link.label} 
                href={link.href} 
                onClick={() => setMobileMenuOpen(false)}
                className="text-2xl font-black uppercase tracking-widest hover:text-arc-orange transition-colors"
              >
                {link.label}
              </a>
            ))}
            <Button variant="primary" onClick={() => setMobileMenuOpen(false)}>
              Inscrever-se
            </Button>
        </div>
      </nav>

      <main>
        <Hero />
        <LootSection />
        <ExtractionLoop />
        
        {/* Newsletter Section */}
        <section className="py-24 bg-arc-orange text-black">
          <div className="container mx-auto px-6 text-center">
            <h2 className="text-4xl md:text-6xl font-black mb-6 uppercase tracking-tight">
              Não Perca o Drop
            </h2>
            <p className="text-xl font-bold mb-8 max-w-2xl mx-auto">
              Inscreva-se para receber atualizações exclusivas sobre novos equipamentos, mapas e datas de beta.
            </p>
            <form className="max-w-md mx-auto flex flex-col md:flex-row gap-4" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="SEU E-MAIL" 
                className="flex-1 bg-black text-white px-6 py-4 font-mono focus:outline-none focus:ring-2 focus:ring-white border-none placeholder:text-gray-500"
              />
              <button className="bg-white text-black font-black uppercase tracking-wider px-8 py-4 hover:bg-black hover:text-white transition-colors">
                Enviar
              </button>
            </form>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default App;