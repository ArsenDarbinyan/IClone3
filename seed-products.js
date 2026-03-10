// Скрипт для добавления начальных продуктов
const seedProducts = [
  {
    name: 'iPhone 15 Pro Max Clone',
    category: 'Սմարթֆոններ',
    price: 349900,
    images: ['https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400'],
    description: 'Բարձրորակ կրկնօրինակ iPhone 15 Pro Max նույն դիզայնով և ֆունկցիոնալությամբ',
    stock: 25,
    featured: true
  },
  {
    name: 'Samsung Galaxy S24 Ultra Clone',
    category: 'Սմարթֆոններ',
    price: 319900,
    images: ['https://images.unsplash.com/photo-1598300030182-194d5f842463?w=400'],
    description: 'Պրեմիում կրկնօրինակ Samsung Galaxy S24 Ultra',
    stock: 20,
    featured: true
  },
  {
    name: 'AirPods Pro Clone',
    category: 'Աուդիո սարքեր',
    price: 49900,
    images: ['https://images.unsplash.com/photo-1588423771073-b8903fbb85b5?w=400'],
    description: 'Անլար ականջակալներ ակտիվ աղմուկի ճնշմամբ',
    stock: 100,
    featured: false
  },
  {
    name: 'Apple Watch Series 9 Clone',
    category: 'Ժամացույցներ',
    price: 89900,
    images: ['https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=400'],
    description: 'Խելացի ժամացույց առողջության հետևման համակարգով',
    stock: 40,
    featured: false
  },
  {
    name: 'iPad Pro 12.9" Clone',
    category: 'Պլանշետներ',
    price: 199900,
    images: ['https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400'],
    description: 'Պրոֆեսիոնալ պլանշետ M2 պրոցեսորով',
    stock: 15,
    featured: true
  },
  {
    name: 'MacBook Air M2 Clone',
    category: 'Նոթբուքեր',
    price: 299900,
    images: ['https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400'],
    description: 'Հանգիստ նոթբուք M2 չիպով',
    stock: 10,
    featured: true
  }
];

console.log('Seed products ready:', seedProducts.length);
console.log('First product:', seedProducts[0]);
