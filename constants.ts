import { Branch, Category, Product } from './types';

export const WHATSAPP_NUMBER = '8801700000000'; // Placeholder number

export const BRANCHES: Branch[] = [
  { id: '1', name: 'Bailey Road', address: '12 New Bailey Road, Dhaka', phone: '+880 1711-000001' },
  { id: '2', name: 'Gulshan 1', address: 'House 5, Road 12, Gulshan 1', phone: '+880 1711-000002' },
  { id: '3', name: 'Dhanmondi', address: 'Satmasjid Road, House 45', phone: '+880 1711-000003' },
  { id: '4', name: 'Uttara', address: 'Sector 4, Road 7, House 22', phone: '+880 1711-000004' },
  { id: '5', name: 'Banani', address: 'Road 11, Block D', phone: '+880 1711-000005' },
  { id: '6', name: 'Mirpur', address: 'Section 10, Circle', phone: '+880 1711-000006' },
  { id: '7', name: 'Motijheel', address: 'Dilkusha C/A', phone: '+880 1711-000007' },
  { id: '8', name: 'Chittagong GEC', address: 'GEC Circle, Chittagong', phone: '+880 1811-000008' },
];

export const PRODUCTS: Product[] = [
  // Best Sellers
  {
    id: 'bs1',
    name: 'Premium Ghee Laddu',
    category: Category.SWEETS_DRY,
    price: 1200,
    unit: 'kg',
    isBestSeller: true,
    description: 'Traditional laddu made with pure ghee and roasted nuts.',
    // Laddu/Sweet Ball
    image: 'https://images.unsplash.com/photo-1630409351241-e90e7f5e4718?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'bs2',
    name: 'Kalo Jam',
    category: Category.SWEETS_SYRUP,
    price: 600,
    unit: 'kg',
    isBestSeller: true,
    description: 'Deep fried milk solids soaked in sugar syrup. A classic.',
    // Gulab Jamun
    image: 'https://images.unsplash.com/photo-1605349132578-1a985d345579?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'bs3',
    name: 'Chicken Patties',
    category: Category.SAVORY,
    price: 60,
    unit: 'pc',
    isBestSeller: true,
    description: 'Flaky pastry filled with spicy chicken filling.',
    // Puff Pastry
    image: 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'bs4',
    name: 'Special Toast Biscuit',
    category: Category.BISCUITS,
    price: 250,
    unit: 'jar',
    isBestSeller: true,
    description: 'Crunchy sweet toast biscuits, perfect for tea time.',
    // Rusk/Biscotti
    image: 'https://images.unsplash.com/photo-1619684693214-e538d613993d?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'bs5',
    name: 'Mishti Doi (Bogura)',
    category: Category.SWEETS_SYRUP,
    price: 320,
    unit: 'kg',
    isBestSeller: true,
    description: 'Famous sweet yogurt from Bogura.',
    // Clay pot dessert
    image: 'https://images.unsplash.com/photo-1571212515416-f6314469b9b3?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'bs6',
    name: 'Sondesh',
    category: Category.SWEETS_DRY,
    price: 1400,
    unit: 'kg',
    isBestSeller: true,
    description: 'Delicate milk-based sweet.',
    // White fudge/barfi
    image: 'https://images.unsplash.com/photo-1567332262972-7634f191cb34?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'bs7',
    name: 'Lachcha Semai',
    category: Category.SAVORY,
    price: 150,
    unit: 'pack',
    isBestSeller: true,
    description: 'Fine vermicelli for desserts.',
    // Vermicelli
    image: 'https://images.unsplash.com/photo-1626079972304-45216298533c?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'bs8',
    name: 'Ovaltin Cake',
    category: Category.BAKERY,
    price: 850,
    unit: 'lb',
    isBestSeller: true,
    description: 'Rich chocolate malt cake.',
    // Chocolate cake
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=800&auto=format&fit=crop'
  },

  // New Arrivals
  {
    id: 'n1',
    name: 'Sugar-Free Sandesh',
    category: Category.SWEETS_DRY,
    price: 1600,
    unit: 'kg',
    isNewArrival: true,
    description: 'Sweetened with stevia, perfect for health conscious.',
    // Light colored sweet
    image: 'https://images.unsplash.com/photo-1595865725048-8a88185c070d?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'n2',
    name: 'Masala Cookies',
    category: Category.BISCUITS,
    price: 350,
    unit: 'jar',
    isNewArrival: true,
    // Cookies
    image: 'https://images.unsplash.com/photo-1499636138143-bd649043ce52?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'n3',
    name: 'Beef Shingara',
    category: Category.SAVORY,
    price: 25,
    unit: 'pc',
    isNewArrival: true,
    // Samosa
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'n4',
    name: 'Chocolate Crossaint',
    category: Category.BAKERY,
    price: 120,
    unit: 'pc',
    isNewArrival: true,
    // Croissant
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=800&auto=format&fit=crop'
  },

  // Bakery Fresh
  {
    id: 'bf1',
    name: 'Plain White Bread',
    category: Category.BREAD,
    price: 80,
    unit: 'loaf',
    isBakeryFresh: true,
    // Bread Loaf
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'bf2',
    name: 'Burger Buns (4pcs)',
    category: Category.BREAD,
    price: 100,
    unit: 'pack',
    isBakeryFresh: true,
    // Buns
    image: 'https://images.unsplash.com/photo-1621259560370-13f56ce23555?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'bf3',
    name: 'Danish Pastry',
    category: Category.BAKERY,
    price: 60,
    unit: 'pc',
    isBakeryFresh: true,
    // Pastry
    image: 'https://images.unsplash.com/photo-1509365465985-25d11c17e812?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'bf4',
    name: 'Fruit Cake',
    category: Category.BAKERY,
    price: 450,
    unit: 'lb',
    isBakeryFresh: true,
    // Fruit Cake
    image: 'https://images.unsplash.com/photo-1601021487532-38d5f3030366?q=80&w=800&auto=format&fit=crop'
  },

  // Others for category filling
  {
    id: 'g1',
    name: 'Eid Special Gift Box',
    category: Category.GIFTS,
    price: 2500,
    unit: 'box',
    // Gift Box
    image: 'https://images.unsplash.com/photo-1512909006721-3d6018887383?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'w1',
    name: 'Holud Dala Saji',
    category: Category.WEDDING,
    price: 5000,
    unit: 'set',
    // Wedding Tray/Decor
    image: 'https://images.unsplash.com/photo-1637775558364-c2c62c385c3b?q=80&w=800&auto=format&fit=crop'
  }
];