export interface Product {
    id: string;
    title: string;
    description: string;
    price: number;
    category: string;
    images: string[];
    designer: Designer;
    tags: string[];
    isNew?: boolean;
    isFeatured?: boolean;
    rating: number;
    reviews: Review[];
}

export interface Designer {
    id: string;
    name: string;
    avatar: string;
    bio: string;
    portfolio: string[];
    rating: number;
    services: Service[];
    isAvailable: boolean;
}

export interface Service {
    id: string;
    title: string;
    description: string;
    price: number;
    category: string;
    designerId: string;
    duration: string;
    deliverables: string[];
    severity?: string;
    isFeatured?: boolean;
    createdAt: string;
    image: string;
}

export interface Review {
    id: string;
    userId: string;
    userName: string;
    rating: number;
    comment: string;
    date: string;
}

export interface CartItem {
    id: string;
    productId: string;
    quantity: number;
}

export interface Order {
    id: string;
    userId: string;
    items: CartItem[];
    total: number;
    status: 'pending' | 'paid' | 'failed';
    paymentMethod: string;
    createdAt: string;
}

export interface User {
    id: string;
    name: string;
    email: string;
    avatar: string;
    role: 'user' | 'designer' | 'admin';
    orders: Order[];
    cart: CartItem[];
}

export interface ChatMessage {
    id: string;
    content: string;
    sender: 'user' | 'bot';
    timestamp: string;
} 