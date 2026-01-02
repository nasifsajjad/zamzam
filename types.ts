export interface Product {
  id: string;
  name: string;
  category: Category;
  price: number;
  unit: string; // e.g., 'kg', 'pcs', 'box'
  description?: string;
  image: string;
  isBestSeller?: boolean;
  isNewArrival?: boolean;
  isBakeryFresh?: boolean;
}

export enum Category {
  ALL = 'All',
  SWEETS_DRY = 'Dry Sweets',
  SWEETS_SYRUP = 'Syrup Sweets',
  BAKERY = 'Bakery',
  SAVORY = 'Savory & Snacks',
  BREAD = 'Bread & Bun',
  BISCUITS = 'Biscuits & Cookies',
  GIFTS = 'Gift Packs',
  WEDDING = 'Wedding Packs'
}

export interface Branch {
  id: string;
  name: string;
  address: string;
  phone: string;
  mapLink?: string;
}
