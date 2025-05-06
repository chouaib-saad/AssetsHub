import { Product, Designer, Service, Review, User } from '../types';

export const mockDesigners: Designer[] = [
    {
        id: '1',
        name: 'Sarah Johnson',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330',
        bio: 'Award-winning UI/UX designer with 5+ years of experience',
        portfolio: [
            'https://images.unsplash.com/photo-1460925895917-afdab827c52f',
            'https://images.unsplash.com/photo-1558655146-9f40138edfeb',
            'https://images.unsplash.com/photo-1558655146-d09347e92766'
        ],
        rating: 4.8,
        services: [],
        isAvailable: true
    },
    {
        id: '2',
        name: 'Michael Chen',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d',
        bio: 'Specialized in brand identity and logo design',
        portfolio: [
            'https://images.unsplash.com/photo-1558655146-9f40138edfeb',
            'https://images.unsplash.com/photo-1558655146-d09347e92766',
            'https://images.unsplash.com/photo-1460925895917-afdab827c52f'
        ],
        rating: 4.9,
        services: [],
        isAvailable: true
    }
];

export const mockServices: Service[] = [
    {
        id: '1',
        title: 'Premium Logo Design',
        description: 'Professional logo design with unlimited revisions',
        price: 299,
        category: 'Logo Design',
        designerId: '1',
        duration: '7 days',
        deliverables: ['Source files', 'Multiple formats', 'Brand guidelines'],
        isFeatured: true
    },
    {
        id: '2',
        title: 'UI/UX Design Package',
        description: 'Complete UI/UX design for web or mobile app',
        price: 599,
        category: 'UI/UX Design',
        designerId: '2',
        duration: '14 days',
        deliverables: ['Wireframes', 'Prototypes', 'Design system'],
        isFeatured: true
    }
];

export const mockProducts: Product[] = [
    {
        id: '1',
        title: 'Modern UI Kit',
        description: 'Complete UI kit with 100+ components',
        price: 49.99,
        category: 'UI Kits',
        images: [
            'https://images.unsplash.com/photo-1460925895917-afdab827c52f',
            'https://images.unsplash.com/photo-1558655146-9f40138edfeb',
            'https://images.unsplash.com/photo-1558655146-d09347e92766'
        ],
        designer: mockDesigners[0],
        tags: ['UI', 'Design System', 'Components'],
        isNew: true,
        isFeatured: true,
        rating: 4.8,
        reviews: []
    },
    {
        id: '2',
        title: 'Brand Identity Package',
        description: 'Complete brand identity design system',
        price: 99.99,
        category: 'Branding',
        images: [
            'https://images.unsplash.com/photo-1558655146-9f40138edfeb',
            'https://images.unsplash.com/photo-1558655146-d09347e92766',
            'https://images.unsplash.com/photo-1460925895917-afdab827c52f'
        ],
        designer: mockDesigners[1],
        tags: ['Branding', 'Identity', 'Guidelines'],
        isFeatured: true,
        rating: 4.9,
        reviews: []
    }
];

export const mockUser: User = {
    id: '1',
    name: 'John Doe',
    email: 'john@example.com',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e',
    role: 'user',
    orders: [],
    cart: []
}; 