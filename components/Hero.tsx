import React from 'react';
import Button from './Button';
import { ChevronDown } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/seed/arc-battle/1920/1080?grayscale&blur=2" 
          alt="Background" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-[#050505]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_#050505_100%)]"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center">
        <div className="inline-block mb-4 px-4 py-1 border border-arc-orange/50 text-arc-orange text-xs font-mono tracking-[0.2em] uppercase bg-black/50 backdrop-blur-md">
          A Resistência Precisa de Você
        </div>
        
        <h1 className="text-6xl md:text-8xl lg:text-9xl font-black text-white tracking-tighter mb-6 leading-none">
          ARC <span className="text-transparent bg-clip-text bg-gradient-to-r from-arc-orange to-red-600">RAIDERS</span>
        </h1>
        
        <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mb-10 font-light leading-relaxed">
          Enfrente a tirania das máquinas ARC. Saqueie recursos vitais. <br className="hidden md:block"/>
          Construa seu arsenal e sobreviva em um mundo devastado.
        </p>

        <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
          <Button variant="primary" className="min-w-[200px]">
            Jogue Agora
          </Button>
          <Button variant="outline" className="min-w-[200px]">
            Ver Trailer
          </Button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-gray-500">
        <ChevronDown size={32} />
      </div>
    </section>
  );
};

export default Hero;