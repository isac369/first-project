import React from 'react';
import { NAV_LINKS } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black border-t border-white/10 py-12">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center mb-8">
          <div className="text-2xl font-black tracking-tighter text-white mb-4 md:mb-0">
            ARC <span className="text-arc-orange">RAIDERS</span>
          </div>
          
          <nav className="flex gap-8">
            {NAV_LINKS.map(link => (
              <a 
                key={link.label} 
                href={link.href}
                className="text-sm font-mono text-gray-500 hover:text-white transition-colors uppercase"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-600 font-mono">
          <p>&copy; 2024 Embark Studios. Todos os direitos reservados.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">Política de Privacidade</a>
            <a href="#" className="hover:text-white">Termos de Serviço</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;