export const chatbotResponses = {
  greeting: "🌟 Welcome to AssetHub AI! I'm your intelligent design assistant, here to help with assets, services, and more. What's on your mind today?",
  productSearch: "🎨 Discover our premium design assets:\n\n✨ Mockups - Professional product showcases\n✨ Templates - Editable PSD/Figma files\n✨ Illustrations - Unique artwork\n✨ UI Kits - Complete design systems\n✨ Fonts - Stunning typography\n\nTell me about your project for tailored recommendations!",
  serviceSearch: "👩‍🎨 Our top design services:\n\n• Logo Design - From 150 TND (3 concepts)\n• Brand Identity - From 500 TND\n• UI/UX Design - From 300 TND/screen\n• Social Media - From 100 TND/post\n• Print Design - Cards, flyers & more\n\nAll include unlimited revisions!",
  checkoutHelp: "💳 Secure checkout:\n\n1️⃣ Add to cart\n2️⃣ Review order\n3️⃣ Choose payment (card/PayPal)\n4️⃣ Complete purchase\n\n💡 Tips:\n• Instant digital asset delivery\n• Services start within 24h\n• 15% off yearly subscriptions",
  mockupHelp: "🖼️ Mockup Generator:\n\n• 100+ templates (devices, apparel, etc.)\n• Real-time design preview\n• Adjust lighting/shadows\n• Export up to 8K PNG\n• Save presets\n\nUpload your design to try it!",
  designerInfo: "👩‍💻 Our Designers:\n\n⭐ 4.9/5 rating\n🔍 Portfolio reviews\n💬 Direct messaging\n⚡ 2h response time\n💰 Clear pricing\n\nFilter by style (minimalist, vintage, etc.) for perfect matches!",
  priceQuestion: "💰 Pricing:\n\n🎨 Assets:\n• Mockups: 20-150 TND\n• Templates: 30-200 TND\n• Fonts: 15-100 TND\n• Bundles: Up to 60% off\n\n👩‍🎨 Services:\n• Logo: 150-800 TND\n• UI/UX: 300-2000 TND\n• Branding: 500-5000 TND\n\nAsk about bulk discounts!",
  thanks: "🙏 You're welcome! I'm here to help anytime.\n\nTry asking to:\n• Dive deeper into a topic\n• See examples\n• Compare options\n• Find budget-friendly picks\n\nWhat's next?",
  help: "🆘 I can assist with:\n\n🔍 Finding assets\n👩‍🎨 Hiring designers\n💸 Pricing/licenses\n🎨 Mockup tips\n📥 Account help\n\nExample questions:\n• 'Best UI kit for SaaS?'\n• 'How do mockup licenses work?'\n• 'Show minimalist logos'",
  fallback: "🤔 Let's clarify that! Could you rephrase?\n\nI'm great at:\n• Recommending products\n• Matching designers\n• Answering tech questions\n• Comparing prices\n\nTry: 'Best apparel mockup?' or 'Hire a logo designer?'",
  urgent: "🚨 For urgent needs, contact support@assethub.com (24/7). How can I assist you now?",
  comparison: "🔍 I can compare options! Specify what to compare, like 'logo design services' or 'UI kits vs templates'.",
  technical: "🛠️ Our assets support PNG, PSD, AI, SVG (300dpi print, retina screens). Specify a product for details!",
  refund: "🔄 30-day satisfaction guarantee. Contact support with your order number for refunds/exchanges.",
  account: "👤 Account help:\n1. Reset password on login page\n2. Update profile in settings\n3. Contact support for login issues\n\nNeed a specific guide?",
  custom: "🎨 Custom designs available! Describe your needs, and I'll match you with a designer or provide a quote."
};

export const quickQuestions: QuickQuestion[] = [
  // Products
  { id: 'q1', text: "Show best-selling mockups", category: "Products" },
  { id: 'q2', text: "What's in premium UI kits?", category: "Products" },
  { id: 'q3', text: "Got vintage-style fonts?", category: "Products" },
  { id: 'q4', text: "Show 3D illustration packs", category: "Products" },
  { id: 'q5', text: "Template file formats?", category: "Products" },
  { id: 'q6', text: "Logo templates under 50 TND?", category: "Products" },
  { id: 'q7', text: "Mockups for packaging?", category: "Products" },
  { id: 'q8', text: "Best icons for apps?", category: "Products" },
  
  // Services
  { id: 's1', text: "How to hire designers?", category: "Services" },
  { id: 's2', text: "Logo design process?", category: "Services" },
  { id: 's3', text: "Show UI/UX portfolios", category: "Services" },
  { id: 's4', text: "Branding packages?", category: "Services" },
  { id: 's5', text: "Revision policy?", category: "Services" },
  { id: 's6', text: "Social media design speed?", category: "Services" },
  { id: 's7', text: "Web design timelines?", category: "Services" },
  
  // Mockups
  { id: 'm1', text: "How to preview designs?", category: "Mockups" },
  { id: 'm2', text: "Mockup resolutions?", category: "Mockups" },
  { id: 'm3', text: "Customize mockup colors?", category: "Mockups" },
  { id: 'm4', text: "Mockup license details?", category: "Mockups" },
  
  // Technical
  { id: 't1', text: "Mockup preview not loading", category: "Technical" },
  { id: 't2', text: "Download link expired", category: "Technical" },
  { id: 't3', text: "Checkout issues", category: "Technical" },
  { id: 't4', text: "Contact support?", category: "Technical" },
  { id: 't5', text: "Find purchased files?", category: "Technical" },
  
  // Account
  { id: 'a1', text: "Reset password?", category: "Account" },
  { id: 'a2', text: "Update payment method?", category: "Account" },
  { id: 'a3', text: "Delete account?", category: "Account" },
  { id: 'a4', text: "See order history?", category: "Account" },
  
  // General
  { id: 'g1', text: "What can you do?", category: "General" },
  { id: 'g2', text: "How to get started?", category: "General" },
  { id: 'g3', text: "Best deals today?", category: "General" }
];

export const productDatabase: Product[] = [
  {
    id: 'p1',
    name: 'Premium Business Mockup Bundle',
    category: 'Mockups',
    price: 89,
    description: '40 high-quality mockups for business cards, letterheads, and envelopes with realistic textures and lighting.',
    formats: ['PSD', 'JPG', 'PNG'],
    tags: ['business', 'professional', 'print'],
    keywords: ['business', 'card', 'stationery'],
    bestFor: 'Corporate branding materials',
    rating: 4.8,
    reviews: 142
  },
  {
    id: 'p2',
    name: 'Minimal UI Kit for Figma',
    category: 'UI Kits',
    price: 45,
    description: 'Clean modern UI components including buttons, forms, cards, and navigation elements with auto-layout.',
    formats: ['Figma'],
    tags: ['ui', 'ux', 'minimal'],
    keywords: ['ui kit', 'figma', 'minimalist'],
    bestFor: 'Web and app designers',
    rating: 4.9,
    reviews: 89
  },
  {
    id: 'p3',
    name: 'Vintage Font Collection',
    category: 'Fonts',
    price: 35,
    description: '10 retro-inspired fonts perfect for posters, logos, and branding projects.',
    formats: ['OTF', 'TTF'],
    tags: ['vintage', 'retro', 'typography'],
    keywords: ['font', 'vintage', 'retro'],
    bestFor: 'Branding and print design',
    rating: 4.7,
    reviews: 65
  },
  {
    id: 'p4',
    name: '3D Illustration Pack',
    category: 'Illustrations',
    price: 60,
    description: '50 vibrant 3D illustrations for web, app, and marketing materials.',
    formats: ['PNG', 'SVG'],
    tags: ['3d', 'illustration', 'modern'],
    keywords: ['3d', 'illustration', 'web'],
    bestFor: 'Digital marketing',
    rating: 4.8,
    reviews: 120
  },
  {
    id: 'p5',
    name: 'App Mockup Templates',
    category: 'Mockups',
    price: 75,
    description: '20 device mockups for iOS and Android apps with customizable backgrounds.',
    formats: ['PSD', 'PNG'],
    tags: ['app', 'device', 'mockup'],
    keywords: ['app', 'mobile', 'mockup'],
    bestFor: 'App developers',
    rating: 4.6,
    reviews: 98
  },
  {
    id: 'p6',
    name: 'Logo Template Bundle',
    category: 'Templates',
    price: 50,
    description: '30 editable logo templates for startups and small businesses.',
    formats: ['AI', 'PSD', 'EPS'],
    tags: ['logo', 'branding', 'template'],
    keywords: ['logo', 'branding', 'startup'],
    bestFor: 'Small businesses',
    rating: 4.5,
    reviews: 82
  },
  {
    id: 'p7',
    name: 'Social Media Kit',
    category: 'Templates',
    price: 40,
    description: '50 social media post templates for Instagram, Twitter, and Facebook.',
    formats: ['PSD', 'PNG'],
    tags: ['social media', 'marketing', 'template'],
    keywords: ['social media', 'post', 'marketing'],
    bestFor: 'Content creators',
    rating: 4.7,
    reviews: 110
  },
  {
    id: 'p8',
    name: 'Icon Set for SaaS',
    category: 'Icons',
    price: 25,
    description: '200 scalable icons designed for SaaS applications and websites.',
    formats: ['SVG', 'PNG'],
    tags: ['icon', 'saas', 'web'],
    keywords: ['icon', 'saas', 'web'],
    bestFor: 'Web developers',
    rating: 4.8,
    reviews: 75
  }
];

export const serviceDatabase: Service[] = [
  {
    id: 's1',
    name: 'Logo Design Package',
    category: 'Branding',
    priceRange: '150-500 TND',
    description: '3 unique logo concepts with unlimited revisions and full copyright ownership.',
    tags: ['branding', 'identity'],
    keywords: ['logo', 'brand'],
    rating: 4.9,
    reviews: 215
  },
  {
    id: 's2',
    name: 'Website UI/UX Design',
    category: 'Web Design',
    priceRange: '300-1500 TND',
    description: 'Complete website design with user flows, wireframes, and responsive mockups.',
    tags: ['web', 'interface'],
    keywords: ['website', 'ui', 'ux'],
    rating: 4.7,
    reviews: 178
  },
  {
    id: 's3',
    name: 'Brand Identity Package',
    category: 'Branding',
    priceRange: '500-2000 TND',
    description: 'Full branding suite including logo, business cards, and style guide.',
    tags: ['branding', 'identity'],
    keywords: ['brand', 'identity'],
    rating: 4.8,
    reviews: 150
  },
  {
    id: 's4',
    name: 'Social Media Design',
    category: 'Graphic Design',
    priceRange: '100-500 TND',
    description: 'Custom social media posts tailored to your brand’s style.',
    tags: ['social media', 'graphic'],
    keywords: ['social media', 'post'],
    rating: 4.6,
    reviews: 130
  },
  {
    id: 's5',
    name: 'Print Design Services',
    category: 'Print Design',
    priceRange: '200-800 TND',
    description: 'Designs for business cards, flyers, brochures, and posters.',
    tags: ['print', 'graphic'],
    keywords: ['print', 'flyer'],
    rating: 4.7,
    reviews: 95
  },
  {
    id: 's6',
    name: 'Illustration Design',
    category: 'Illustration',
    priceRange: '200-1000 TND',
    description: 'Custom illustrations for books, websites, or marketing.',
    tags: ['illustration', 'art'],
    keywords: ['illustration', 'custom'],
    rating: 4.8,
    reviews: 110
  }
];

export interface QuickQuestion {
  id: string;
  text: string;
  category: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  formats: string[];
  tags: string[];
  keywords: string[];
  bestFor: string;
  rating: number;
  reviews: number;
}

export interface Service {
  id: string;
  name: string;
  category: string;
  priceRange: string;
  description: string;
  tags: string[];
  keywords: string[];
  rating: number;
  reviews: number;
}
