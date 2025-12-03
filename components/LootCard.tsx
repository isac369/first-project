import React from 'react';
import { LootItem, Rarity } from '../types';
import { Box, Crosshair, Zap, Shield } from 'lucide-react';

interface LootCardProps {
  item: LootItem;
}

const LootCard: React.FC<LootCardProps> = ({ item }) => {
  const getRarityColor = (rarity: Rarity) => {
    switch (rarity) {
      case Rarity.LEGENDARY: return 'border-yellow-500 text-yellow-500 shadow-yellow-900/20';
      case Rarity.EPIC: return 'border-purple-500 text-purple-500 shadow-purple-900/20';
      case Rarity.RARE: return 'border-blue-500 text-blue-500 shadow-blue-900/20';
      default: return 'border-gray-500 text-gray-400 shadow-gray-900/20';
    }
  };

  const getIcon = () => {
    switch (item.category) {
      case 'Armamento': return <Crosshair className="w-4 h-4" />;
      case 'Gadget': return <Zap className="w-4 h-4" />;
      case 'Cosmético': return <Shield className="w-4 h-4" />;
      default: return <Box className="w-4 h-4" />;
    }
  };

  return (
    <div className={`group relative bg-arc-gray/50 border ${getRarityColor(item.rarity)} hover:bg-arc-gray transition-all duration-300 overflow-hidden`}>
      {/* Image Container */}
      <div className="relative aspect-square overflow-hidden bg-black">
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10" />
        <img 
          src={item.imageUrl} 
          alt={item.name} 
          className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 scale-100 group-hover:scale-110"
        />
        
        {/* Rarity Badge */}
        <div className={`absolute top-2 right-2 z-20 px-2 py-1 text-xs font-mono font-bold border bg-black/50 backdrop-blur-sm ${getRarityColor(item.rarity)}`}>
          {item.rarity.toUpperCase()}
        </div>
      </div>

      {/* Content */}
      <div className="p-4 relative z-20">
        <div className="flex items-center gap-2 mb-2 text-xs font-mono uppercase tracking-widest opacity-70">
          {getIcon()}
          <span>{item.category}</span>
        </div>
        
        <h3 className="text-xl font-bold mb-2 font-sans text-white group-hover:text-arc-orange transition-colors">
          {item.name}
        </h3>
        
        <p className="text-sm text-gray-400 mb-4 line-clamp-2">
          {item.description}
        </p>

        {/* Stats Grid if available */}
        {item.stats && (
          <div className="grid grid-cols-2 gap-2 border-t border-white/10 pt-3 mt-auto">
            {Object.entries(item.stats).map(([key, value]) => (
              <div key={key} className="flex flex-col">
                <span className="text-[10px] uppercase text-gray-500 font-mono">{key}</span>
                <span className="text-sm font-mono font-bold text-white">{value}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Decoration */}
      <div className="absolute bottom-0 left-0 w-8 h-8 border-l-2 border-b-2 border-current opacity-50" />
      <div className="absolute top-0 right-0 w-8 h-8 border-r-2 border-t-2 border-current opacity-50" />
    </div>
  );
};

export default LootCard;