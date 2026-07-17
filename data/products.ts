import { Product } from '@/types';

export const products: Product[] = [
  {
    id: 'rc-1',
    name: 'Classic Chips & Chicken Combo',
    description: 'The iconic Nansana big seller! Double-cooked crispy golden fries paired with 2 large pieces of our crunchy, brined fried chicken and fresh local coleslaw.',
    price: 15000,
    image: 'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=600&h=400&q=80',
    category: 'Chicken Staples',
    hasSpiciness: true,
    hasExtras: true
  },
  {
    id: 'rc-2',
    name: 'Whole Grilled Chicken & Chips',
    description: 'A premium flame-grilled whole local chicken, marinated in royal honey-garlic spices, served with a family-sized mountain of golden chips.',
    price: 40000,
    image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=600&h=400&q=80',
    category: 'Chicken Staples',
    hasSpiciness: true,
    hasExtras: true
  },
  {
    id: 'rc-3',
    name: 'Crunchy Chicken Nuggets',
    description: '8 pieces of hand-battered, crisp-fried chicken nuggets served with our signature royal sweet chili dipping sauce.',
    price: 12000,
    image: 'https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?auto=format&fit=crop&w=600&h=400&q=80',
    category: 'Chicken Staples',
    hasSpiciness: false,
    hasExtras: true
  },
  {
    id: 'rc-4',
    name: 'Traditional Chicken Stew',
    description: 'Slow-simmered local Ugandan chicken stew in a rich, flavorful gravy of tomatoes, carrots, and sweet bell peppers. Best paired with beef pilao!',
    price: 16000,
    image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=600&h=400&q=80',
    category: 'Chicken Staples',
    hasSpiciness: false,
    hasExtras: true
  },
  {
    id: 'rc-5',
    name: 'Royal Double Beef Burger',
    description: 'Proudly marketed as Nansana\'s local "Burger Kings"! Two juicy flame-grilled local beef patties, melted cheddar, crisp lettuce, tomatoes, and royal burger sauce.',
    price: 18000,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&h=400&q=80',
    category: 'Burgers & Pizza',
    hasSpiciness: true,
    hasExtras: true
  },
  {
    id: 'rc-6',
    name: 'Royal Crispy Chicken Burger',
    description: 'Single crispy-fried chicken breast fillet on a toasted sesame bun with garlic mayo, pickles, and fresh shredded lettuce.',
    price: 12000,
    image: 'https://images.unsplash.com/photo-1625813506062-0aeb1d7a094b?auto=format&fit=crop&w=600&h=400&q=80',
    category: 'Burgers & Pizza',
    hasSpiciness: true,
    hasExtras: true
  },
  {
    id: 'rc-7',
    name: 'Spicy Chicken Tikka Pizza',
    description: 'Fresh hand-tossed dough topped with spicy chicken tikka pieces, green peppers, onions, and gooey mozzarella. Includes our 10% off local discount promo!',
    price: 25000,
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&h=400&q=80',
    category: 'Burgers & Pizza',
    hasSpiciness: true,
    hasExtras: true
  },
  {
    id: 'rc-8',
    name: 'Savory Beef Pilao Rice',
    description: 'Fragrant, slow-cooked Ugandan style beef pilao rice, loaded with spices, cardamom, sweet caramelized onions, and tender Ugandan beef chunks.',
    price: 10000,
    image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=600&h=400&q=80',
    category: 'The Local Touch',
    hasSpiciness: false,
    hasExtras: true
  },
  {
    id: 'rc-9',
    name: 'Royal Beef Pilao & Grilled Chicken Platter',
    description: 'A heavy local favorite! Savory aromatic beef pilao rice served with a piece of juicy flame-grilled chicken, fresh local greens, and avocado slice.',
    price: 18000,
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&h=400&q=80',
    category: 'The Local Touch',
    hasSpiciness: true,
    hasExtras: true
  },
  {
    id: 'rc-10',
    name: 'Freshly Brewed Ugandan Coffee',
    description: 'Full barista-crafted espresso made from premium, organic Ugandan Arabica beans. Rich, bold, and served hot. Choice of Cappuccino, Latte, or Americano.',
    price: 7000,
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=600&h=400&q=80',
    category: 'Cafe & Bakery',
    hasSpiciness: false,
    hasExtras: false
  },
  {
    id: 'rc-11',
    name: 'Thick Creamy Royal Milkshake',
    description: 'Premium Ugandan dairy ice cream blended with fresh milk. Extremely thick and decadent. Choose: Vanilla, Strawberry, or Chocolate.',
    price: 10000,
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=600&h=400&q=80',
    category: 'Cafe & Bakery',
    hasSpiciness: false,
    hasExtras: false
  },
  {
    id: 'rc-12',
    name: 'Cozy Pastries & Bakery Basket',
    description: 'Freshly baked assortment of Ugandan pastries: flaky sausage rolls, local meat pies, and donuts. Perfect for sit-ins.',
    price: 9000,
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&h=400&q=80',
    category: 'Cafe & Bakery',
    hasSpiciness: false,
    hasExtras: false
  },
  {
    id: 'rc-13',
    name: 'Royal Celebratory Custom Cake (1.5kg)',
    description: 'Elegant custom-baked celebration cake for birthdays and local events. Choose Chocolate, Vanilla, or Red Velvet in notes.',
    price: 65000,
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&h=400&q=80',
    category: 'Party Platters',
    hasSpiciness: false,
    hasExtras: false
  },
  {
    id: 'rc-14',
    name: 'Royal High-Volume Event Platter',
    description: 'The ultimate royal event feast! 10 pieces of crispy chicken, a large tray of beef pilao, massive box of fries, and 4 flaky layered chapatis.',
    price: 85000,
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=600&h=400&q=80',
    category: 'Party Platters',
    hasSpiciness: true,
    hasExtras: true
  }
];
