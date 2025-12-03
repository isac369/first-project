import React, { useState } from 'react';
import { LOOT_ITEMS } from '../constants';
import { Category } from '../types';
import LootCard from './LootCard';

const LootSection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<Category | 'Todos'>('Todos');

  const categories = ['Todos', ...Object.values(Category)];

  const filteredItems = activeFilter === 'Todos' 
    ? LOOT_ITEMS 
    : LOOT_ITEMS.filter(item => item.category === activeFilter);

  return (
    <section id="loot" className="py-24 bg-[#050505] relative border-t border-white/5">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <div className="text-arc-orange font-mono text-sm tracking-widest uppercase mb-2">
              Não existem fábricas. Apenas ruínas.
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4 uppercase leading-none">
              Vasculhe, Adapte<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-arc-orange to-red-600">Sobreviva</span>
            </h2>
            <p className="text-gray-400 max-w-lg text-sm md:text-base leading-relaxed">
              De armas improvisadas a componentes vitais extraídos das próprias máquinas que nos caçam. 
              Tudo o que você encontra tem um preço no subsolo de Speranza. O que você vai levar para casa?
            </p>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat as Category | 'Todos')}
                className={`px-4 py-2 text-xs md:text-sm font-mono uppercase tracking-wider transition-all border ${
                  activeFilter === cat 
                    ? 'bg-white text-black border-white' 
                    : 'bg-transparent text-gray-500 border-gray-800 hover:border-gray-500 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map(item => (
            <LootCard key={item.id} item={item} />
          ))}
        </div>

        {/* Empty State */}
        {filteredItems.length === 0 && (
          <div className="text-center py-20 text-gray-600 font-mono border border-dashed border-gray-800 rounded-lg">
            Nenhum recurso encontrado nesta categoria. Continue procurando, Raider.
          </div>
        )}
      </div>
    </section>
  );
};

export default LootSection;