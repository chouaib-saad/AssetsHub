export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  category: Category;
  tags: string[];
  images: string[];
  designerId: string;
  createdAt: string;
  isNew?: boolean;
  isFeatured?: boolean;
}

export interface Designer {
  id: string;
  name: string;
  email: string;
  profilePicture: string;
  bio: string;
  rating: number;
  portfolio: string[];
}

export interface Service {
  id: string;
  designerId: string;
  title: string;
  description: string;
  price: number;
  category: string;
  createdAt: string;
  isFeatured?: boolean;
  duration: string;
  deliverables: string[];
  severity?: string;
  image: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'client' | 'designer';
  profilePicture?: string;
}

export interface CartItem {
  id: string;
  productId?: string;
  serviceId?: string;
  quantity: number;
}

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  totalPrice: number;
  status: 'pending' | 'paid' | 'failed';
  createdAt: string;
}

export interface Reclamation {
  id: string;
  userId: string;
  orderId: string;
  description: string;
  status: 'open' | 'resolved';
  createdAt: string;
}

export interface MockupPreview {
  id: string;
  userId: string;
  styleImageUrl: string;
  mockupType: 'book' | 't-shirt' | 'pc' | 'tablet';
  previewImageUrl: string;
}

export type Category =
  | 'mockups'
  | 'psds'
  | 'video-stacks'
  | 'illustrations'
  | 'icons'
  | 'templates'
  | 'fonts'
  | 'ui-kits'
  | '3d-assets';

export const categories: { id: Category; name: string; icon: string }[] = [
  { id: 'mockups', name: 'Mockups', icon: '📱' },
  { id: 'psds', name: 'PSDs', icon: '🖌️' },
  { id: 'video-stacks', name: 'Video Stacks', icon: '🎬' },
  { id: 'illustrations', name: 'Illustrations', icon: '🎨' },
  { id: 'icons', name: 'Icons', icon: '⭐' },
  { id: 'templates', name: 'Templates', icon: '📃' },
  { id: 'fonts', name: 'Fonts', icon: '🔤' },
  { id: 'ui-kits', name: 'UI Kits', icon: '🧰' },
  { id: '3d-assets', name: '3D Assets', icon: '🧊' },
];

export const designers: Designer[] = [
  {
    id: 'd1',
    name: 'Sophie Turner',
    email: 'sophie@designhub.com',
    profilePicture: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330',
    bio: 'UI/UX designer with 5+ years of experience specializing in mobile interfaces.',
    rating: 4.9,
    portfolio: [
      'https://images.unsplash.com/photo-1558655146-d09347e92766',
      'https://images.unsplash.com/photo-1569017388533-8d25aad32f1c',
      'https://images.unsplash.com/photo-1547658719-da2b51169166'
    ]
  },
  {
    id: 'd2',
    name: 'Marcus Chen',
    email: 'marcus@designhub.com',
    profilePicture: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d',
    bio: 'Graphic designer focused on branding and identity design with a modern approach.',
    rating: 4.7,
    portfolio: [
      'https://images.unsplash.com/photo-1634942536980-8f7b7a8c9c65',
      'https://images.unsplash.com/photo-1626785774573-4b799315345d',
      'https://images.unsplash.com/photo-1626785774625-ddcddc3445e9'
    ]
  },
  {
    id: 'd3',
    name: 'Aisha Johnson',
    email: 'aisha@designhub.com',
    profilePicture: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2',
    bio: '3D artist and illustrator creating vibrant digital worlds and characters.',
    rating: 4.8,
    portfolio: [
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe',
      'https://images.unsplash.com/photo-1562587694-eaa23db66256',
      'https://images.unsplash.com/photo-1563089145-599997674d42'
    ]
  },
  {
    id: 'd4',
    name: 'Leo Vasiliev',
    email: 'leo@designhub.com',
    profilePicture: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d',
    bio: 'Typography expert and font designer with a passion for clean, readable type.',
    rating: 4.6,
    portfolio: [
      'https://images.unsplash.com/photo-1620928572dk6-fd7b41e4294d',
      'https://images.unsplash.com/photo-1561070791-2526d30994b5',
      'https://images.unsplash.com/photo-1600697395543-e08130f99b66'
    ]
  }
];

export const products: Product[] = [
  {
    id: 'p1',
    title: 'Modern Device Mockup Bundle',
    description: 'A comprehensive collection of high-resolution device mockups including phones, tablets, laptops, and desktop screens. Perfect for showcasing responsive web designs and mobile apps.',
    price: 49.99,
    category: 'mockups',
    tags: ['devices', 'responsive', 'minimalist'],
    images: [
      'https://images.unsplash.com/photo-1516131206008-dd041a9764fd',
      'https://images.unsplash.com/photo-1555774698-0b77e0d5fac6',
      'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8'
    ],
    designerId: 'd1',
    createdAt: '2023-01-15',
    isNew: true,
    isFeatured: true
  },
  {
    id: 'p2',
    title: 'Gradient UI Kit',
    description: 'Beautiful gradient UI components for modern web applications. Includes buttons, forms, cards, and more with customizable color options.',
    price: 39.99,
    category: 'ui-kits',
    tags: ['gradient', 'colorful', 'modern'],
    images: [
      'https://images.unsplash.com/photo-1609921141835-710b7fa6e438',
      'https://images.unsplash.com/photo-1545235617-9465d2a55698',
      'https://images.unsplash.com/photo-1636633762833-5d1658f1e29b'
    ],
    designerId: 'd2',
    createdAt: '2023-02-20',
    isFeatured: true
  },
  {
    id: 'p3',
    title: 'Abstract Vector Illustrations Pack',
    description: 'A collection of 50+ abstract vector illustrations in SVG format. Perfect for adding vibrant visuals to websites, presentations, or print materials.',
    price: 29.99,
    category: 'illustrations',
    tags: ['abstract', 'vibrant', 'vector'],
    images: [
      'https://images.unsplash.com/photo-1550859492-d5da9d8e45f3',
      'https://images.unsplash.com/photo-1614850523459-c2f4c699c52a',
      'https://images.unsplash.com/photo-1607457561901-e6ec3a6d16cf'
    ],
    designerId: 'd3',
    createdAt: '2023-03-05'
  },
  {
    id: 'p4',
    title: 'Minimal Icon Set',
    description: 'Over 500 minimalist line icons for UI design. Includes common interface elements, social media logos, and action icons.',
    price: 19.99,
    category: 'icons',
    tags: ['minimal', 'line', 'interface'],
    images: [
      'https://images.unsplash.com/photo-1574887427561-d3d5d58c9273',
      'https://images.unsplash.com/photo-1623282033815-40b05d96c333',
      'https://images.unsplash.com/photo-1618004912476-29818d81ae2e'
    ],
    designerId: 'd2',
    createdAt: '2023-03-22',
    isNew: true
  },
  {
    id: 'p5',
    title: 'Corporate Branding PSD Templates',
    description: 'Professional PSD templates for corporate branding including business cards, letterheads, envelopes, and presentation folders.',
    price: 59.99,
    category: 'psds',
    tags: ['corporate', 'business', 'professional'],
    images: [
      'https://images.unsplash.com/photo-1586281380117-41087bc643c9',
      'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2',
      'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0'
    ],
    designerId: 'd4',
    createdAt: '2023-04-10',
    isFeatured: true
  },
  {
    id: 'p6',
    title: 'Motion Graphics Video Stack',
    description: 'Ready-to-use motion graphics templates for video editors. Includes lower thirds, transitions, and title animations.',
    price: 79.99,
    category: 'video-stacks',
    tags: ['motion', 'animation', 'video'],
    images: [
      'https://images.unsplash.com/photo-1574717024453-e70f2175dc27',
      'https://images.unsplash.com/photo-1600132806370-bf17e65e942f',
      'https://images.unsplash.com/photo-1611162616475-46b635cb6868'
    ],
    designerId: 'd3',
    createdAt: '2023-05-05'
  },
  {
    id: 'p7',
    title: 'Serif Font Family',
    description: 'Elegant serif font family with 6 weights. Perfect for headlines, body text, and editorial design.',
    price: 45.99,
    category: 'fonts',
    tags: ['serif', 'elegant', 'typography'],
    images: [
      'https://images.unsplash.com/photo-1588345921523-c2dcdb7f1dcd',
      'https://images.unsplash.com/photo-1563089145-599997674d42',
      'https://images.unsplash.com/photo-1560830889-3c4180a47434'
    ],
    designerId: 'd4',
    createdAt: '2023-06-12'
  },
  {
    id: 'p8',
    title: 'Print Magazine Template',
    description: 'InDesign template for modern print magazines. Includes master pages, paragraph styles, and sample layouts.',
    price: 69.99,
    category: 'templates',
    tags: ['print', 'magazine', 'editorial'],
    images: [
      'https://images.unsplash.com/photo-1544536871-6e891baa163f',
      'https://images.unsplash.com/photo-1571723141898-68dfa1e50431',
      'https://images.unsplash.com/photo-1600132806608-90f9489828fb'
    ],
    designerId: 'd1',
    createdAt: '2023-07-18',
    isNew: true
  },
  {
    id: 'p9',
    title: 'Low Poly 3D Character Pack',
    description: 'Collection of 10 low poly 3D character models. Includes rigged and textured files compatible with major 3D software.',
    price: 89.99,
    category: '3d-assets',
    tags: ['low-poly', 'characters', 'game-assets'],
    images: [
      'https://images.unsplash.com/photo-1618172193622-ae2d025f4032',
      'https://images.unsplash.com/photo-1618172193763-c511deb635ca',
      'https://images.unsplash.com/photo-1596496050827-8299e0220de1'
    ],
    designerId: 'd3',
    createdAt: '2023-08-01',
    isFeatured: true
  },
  {
    id: 'p10',
    title: 'E-commerce UI Kit',
    description: 'Complete UI kit for e-commerce sites with 40+ ready-to-use screens. Includes product listings, cart, checkout, and account pages.',
    price: 99.99,
    category: 'ui-kits',
    tags: ['ecommerce', 'shopping', 'mobile'],
    images: [
      'https://images.unsplash.com/photo-1531403009284-440f080d1e12',
      'https://images.unsplash.com/photo-1609921212029-bb5a28e60960',
      'https://images.unsplash.com/photo-1626785774573-4b799315345d'
    ],
    designerId: 'd2',
    createdAt: '2023-09-15',
    isNew: true
  }
];

export const services: Service[] = [
  {
    id: 's1',
    designerId: 'd1',
    title: 'Custom Mobile App Design',
    description: 'Full mobile app design service including wireframes, UI design, and interactive prototypes. All designs are delivered in Figma format.',
    price: 1500,
    category: 'UI/UX Design',
    createdAt: '2023-02-10',
    isFeatured: true,
    duration: '3 months',
    deliverables: ['Wireframes', 'UI Design', 'Interactive Prototype', 'Design System', 'User Flow Documentation'],
    severity: 'High',
    image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 's2',
    designerId: 'd2',
    title: 'Brand Identity Package',
    description: 'Complete brand identity design including logo, color palette, typography, business cards, and brand guidelines document.',
    price: 2000,
    category: 'Branding',
    createdAt: '2023-03-15',
    isFeatured: true,
    duration: '2 months',
    deliverables: ['Logo Design', 'Color Palette', 'Typography', 'Business Cards', 'Brand Guidelines'],
    severity: 'Medium',
    image: 'https://images.unsplash.com/photo-1634942537034-2531766767d1?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 's3',
    designerId: 'd3',
    title: 'Custom 3D Character Creation',
    description: 'Unique 3D character modeling, rigging, and texturing. Delivered in formats compatible with major 3D software.',
    price: 1200,
    category: '3D Design',
    createdAt: '2023-04-20',
    duration: '4 months',
    deliverables: ['3D Character Model', 'Rigging', 'Texturing', 'Animation Set'],
    severity: 'Low',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 's4',
    designerId: 'd4',
    title: 'Custom Font Design',
    description: 'Bespoke font family design with multiple weights. Final deliverables include OTF, TTF, and web font formats.',
    price: 2500,
    category: 'Typography',
    createdAt: '2023-05-05',
    isFeatured: true,
    duration: '2 months',
    deliverables: ['Font Design', 'OTF', 'TTF', 'Web Font'],
    severity: 'High',
    image: 'https://images.unsplash.com/photo-1623282033815-40b05d96c333?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 's5',
    designerId: 'd1',
    title: 'Website Redesign',
    description: 'Complete website redesign with focus on UI/UX improvements. Includes wireframes, mockups, and design specifications.',
    price: 1800,
    category: 'UI/UX Design',
    createdAt: '2023-06-12',
    duration: '4 months',
    deliverables: ['Wireframes', 'Mockups', 'Design Specifications'],
    severity: 'Medium',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 's6',
    designerId: 'd2',
    title: 'Social Media Graphics Package',
    description: 'Monthly package of 20 custom graphics optimized for various social media platforms. Includes templates for future use.',
    price: 800,
    category: 'Social Media',
    createdAt: '2023-07-08',
    duration: '1 month',
    deliverables: ['Graphics', 'Templates'],
    severity: 'Low',
    image: 'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 's7',
    designerId: 'd3',
    title: 'Motion Graphics Animation',
    description: 'Professional motion graphics for videos, presentations, and social media. Includes sound design and music selection.',
    price: 1500,
    category: 'Motion Graphics',
    createdAt: '2023-08-15',
    isFeatured: true,
    duration: '2 months',
    deliverables: ['Motion Graphics', 'Sound Design', 'Final Video'],
    severity: 'Medium',
    image: 'https://images.unsplash.com/photo-1574717024453-e70f2175dc27?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 's8',
    designerId: 'd4',
    title: 'Product Packaging Design',
    description: 'Complete packaging design solution including structural design, graphics, and production files.',
    price: 1200,
    category: 'Packaging',
    createdAt: '2023-09-20',
    duration: '3 months',
    deliverables: ['Structural Design', 'Graphics', 'Production Files'],
    severity: 'High',
    image: 'https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 's9',
    designerId: 'd1',
    title: 'Illustration Series',
    description: 'Set of 10 custom illustrations in your preferred style. Perfect for books, websites, or marketing materials.',
    price: 1000,
    category: 'Illustration',
    createdAt: '2023-10-25',
    isFeatured: true,
    duration: '2 months',
    deliverables: ['10 Illustrations', 'Source Files', 'Usage Rights'],
    severity: 'Medium',
    image: 'https://images.unsplash.com/photo-1600132806370-bf17e65e942f?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 's10',
    designerId: 'd2',
    title: 'UI Component Library',
    description: 'Custom UI component library with 50+ components. Includes documentation and usage examples.',
    price: 2000,
    category: 'UI/UX Design',
    createdAt: '2023-11-30',
    duration: '3 months',
    deliverables: ['Component Library', 'Documentation', 'Usage Examples'],
    severity: 'High',
    image: 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&w=800&q=80'
  }
];

// Mock users for authentication
export const users: User[] = [
  {
    id: 'u1',
    name: 'Admin User',
    email: 'admin@designhub.com',
    role: 'admin',
    profilePicture: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e'
  },
  {
    id: 'u2',
    name: 'Regular User',
    email: 'user@example.com',
    role: 'client',
    profilePicture: 'https://images.unsplash.com/photo-1633332755192-727a05c4013d'
  }
];

// Mock chatbot responses
export const chatbotResponses = {
  greeting: "Hello! Welcome to AssetHub. How can I help you today?",
  productSearch: "I can help you find products. What are you looking for?",
  serviceSearch: "Looking for design services? What kind of project do you need help with?",
  checkoutHelp: "Need help with checkout? Make sure you've added items to your cart first!",
  mockupHelp: "Our style-to-mockup feature lets you preview your designs on various products. Just upload your image and select a mockup type!",
  designerInfo: "We have talented designers available for hire. You can browse their portfolios and services on the Services page.",
  priceQuestion: "Our products range from 19.99 TND to 99.99 TND depending on complexity and type. Services start at 800 TND.",
  fallback: "I'm not sure I understand. Could you rephrase your question?",
};

export function getCartFromLocalStorage(): CartItem[] {
  if (typeof window === 'undefined') return [];

  const cartJson = localStorage.getItem('cart');
  if (!cartJson) return [];

  try {
    return JSON.parse(cartJson);
  } catch (e) {
    console.error('Failed to parse cart from localStorage', e);
    return [];
  }
}

export function saveCartToLocalStorage(cart: CartItem[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem('cart', JSON.stringify(cart));
}

// Function to get product details from ID
export function getProductById(id: string): Product | undefined {
  return products.find(product => product.id === id);
}

// Function to get service details from ID
export function getServiceById(id: string): Service | undefined {
  return services.find(service => service.id === id);
}

// Function to get designer details from ID
export function getDesignerById(id: string): Designer | undefined {
  return designers.find(designer => designer.id === id);
}

// Function to filter products by category
export function getProductsByCategory(category: Category): Product[] {
  return products.filter(product => product.category === category);
}

// Function to get featured products
export function getFeaturedProducts(): Product[] {
  return products.filter(product => product.isFeatured);
}

// Function to get new products
export function getNewProducts(): Product[] {
  return products.filter(product => product.isNew);
}

// Function to get featured services
export function getFeaturedServices(): Service[] {
  return services.filter(service => service.isFeatured);
}

// Function to search products by query
export function searchProducts(query: string): Product[] {
  const lowerQuery = query.toLowerCase();
  return products.filter(product =>
    product.title.toLowerCase().includes(lowerQuery) ||
    product.description.toLowerCase().includes(lowerQuery) ||
    product.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
  );
}

// Function to search services by query
export function searchServices(query: string): Service[] {
  const lowerQuery = query.toLowerCase();
  return services.filter(service =>
    service.title.toLowerCase().includes(lowerQuery) ||
    service.description.toLowerCase().includes(lowerQuery) ||
    service.category.toLowerCase().includes(lowerQuery)
  );
}
