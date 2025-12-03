import React from 'react';
import { Target, Package, Truck, AlertTriangle } from 'lucide-react';

const ExtractionLoop: React.FC = () => {
  const steps = [
    {
      icon: <Target className="w-8 h-8 text-arc-orange" />,
      title: "Infiltre",
      desc: "Entre na zona de perigo. O mundo é hostil, e as máquinas ARC estão vigiando cada movimento."
    },
    {
      icon: <Package className="w-8 h-8 text-arc-orange" />,
      title: "Saqueie",
      desc: "Vasculhe ruínas em busca de armas raras e componentes. Quanto maior o risco, melhor a recompensa."
    },
    {
      icon: <Truck className="w-8 h-8 text-arc-orange" />,
      title: "Extraia",
      desc: "Chame o transporte. É o momento mais perigoso. Se você morrer, perde tudo."
    }
  ];

  return (
    <section id="extraction" className="py-24 bg-arc-gray relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-arc-orange/5 to-transparent pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="mb-16 text-center">
          <div className="flex items-center justify-center gap-2 mb-4 text-arc-orange font-mono text-sm uppercase">
            <AlertTriangle className="w-4 h-4" />
            <span>Alerta de Zona de Combate</span>
            <AlertTriangle className="w-4 h-4" />
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
            O CICLO DE <span className="text-outline-white">SOBREVIVÊNCIA</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Connector Line (Desktop) */}
          <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-gray-700 to-transparent z-0" />

          {steps.map((step, index) => (
            <div key={index} className="relative z-10 group">
              <div className="bg-[#0a0a0a] border border-gray-800 p-8 h-full hover:border-arc-orange transition-colors duration-300">
                <div className="w-16 h-16 bg-arc-gray rounded-full flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform duration-300 border border-gray-700 group-hover:border-arc-orange">
                  {step.icon}
                </div>
                <h3 className="text-2xl font-bold text-white text-center mb-4 font-sans">{step.title}</h3>
                <p className="text-gray-400 text-center leading-relaxed font-light">
                  {step.desc}
                </p>
                <div className="mt-6 flex justify-center text-xs font-mono text-gray-600">
                  PASSO 0{index + 1}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExtractionLoop;