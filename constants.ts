import { LootItem, Rarity, Category } from './types';

export const HERO_VIDEO_PLACEHOLDER = "https://picsum.photos/seed/arc-hero/1920/1080";

export const LOOT_ITEMS: LootItem[] = [
  {
    id: '1',
    name: 'Rifle de Assalto OC-44 "Viper"',
    description: 'Armamento padrão da resistência modificado. Confiável em combates de média distância contra drones batedores.',
    rarity: Rarity.RARE,
    category: Category.WEAPON,
    imageUrl: 'https://picsum.photos/seed/arc-weapon-rifle/400/400',
    stats: { damage: 45, fireRate: 750 }
  },
  {
    id: '2',
    name: 'Célula de Energia ARC Instável',
    description: 'Componente vital extraído do núcleo de um Walker. Extremamente valioso em Speranza, mas atrai máquinas próximas.',
    rarity: Rarity.LEGENDARY,
    category: Category.RESOURCE,
    imageUrl: 'https://picsum.photos/seed/arc-core-energy/400/400',
    stats: { utility: 'Recurso Crítico' }
  },
  {
    id: '3',
    name: 'Lançador de Foguetes "Sledgehammer"',
    description: 'A única resposta eficaz contra a blindagem pesada dos Tyrants. Munição escassa, use com sabedoria.',
    rarity: Rarity.EPIC,
    category: Category.WEAPON,
    imageUrl: 'https://picsum.photos/seed/arc-weapon-heavy/400/400',
    stats: { damage: 1200, fireRate: 15 }
  },
  {
    id: '4',
    name: 'Gancho de Arpéu Tático',
    description: 'Ferramenta de sobrevivência essencial. Permite verticalidade para fugas rápidas ou posicionamento estratégico.',
    rarity: Rarity.COMMON,
    category: Category.GADGET,
    imageUrl: 'https://picsum.photos/seed/arc-gadget-hook/400/400',
    stats: { utility: 'Mobilidade' }
  },
  {
    id: '5',
    name: 'Unidade de Memória Criptografada',
    description: 'Dados táticos recuperados de ruínas antigas. Mercadores pagam alto por informações do velho mundo.',
    rarity: Rarity.RARE,
    category: Category.RESOURCE,
    imageUrl: 'https://picsum.photos/seed/arc-intel/400/400',
    stats: { utility: 'Comércio' }
  },
  {
    id: '6',
    name: 'Emissor de Chamariz Sonoro',
    description: 'Dispositivo improvisado que emite frequências para distrair patrulhas ARC, permitindo uma extração furtiva.',
    rarity: Rarity.EPIC,
    category: Category.GADGET,
    imageUrl: 'https://picsum.photos/seed/arc-gadget-lure/400/400',
    stats: { utility: 'Distração' }
  }
];

export const NAV_LINKS = [
  { label: 'O Jogo', href: '#game' },
  { label: 'Arsenal', href: '#loot' },
  { label: 'Extração', href: '#extraction' },
  { label: 'Comunidade', href: '#community' },
];