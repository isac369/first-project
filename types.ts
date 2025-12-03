export enum Rarity {
  COMMON = 'Comum',
  RARE = 'Raro',
  EPIC = 'Épico',
  LEGENDARY = 'Lendário'
}

export enum Category {
  WEAPON = 'Armamento',
  GADGET = 'Gadget',
  RESOURCE = 'Recurso',
  COSMETIC = 'Cosmético'
}

export interface LootItem {
  id: string;
  name: string;
  description: string;
  rarity: Rarity;
  category: Category;
  imageUrl: string;
  stats?: {
    damage?: number;
    fireRate?: number;
    utility?: string;
  };
}