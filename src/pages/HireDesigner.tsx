import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Search,
    Filter,
    MessageSquare,
    Send,
    Plus,
    Image as ImageIcon,
    Star,
    Clock,
    DollarSign,
    Briefcase,
    Award,
    Mail,
    Phone,
    Globe,
    Linkedin,
    Github,
    ChevronRight,
    X,
    Check,
    Sparkles,
    Paperclip
} from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { cn } from '@/lib/utils';
import Navbar from '@/components/Navbar';
import ChatBot from '@/components/ChatBot';
import { Card } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import '@/styles/messageBox.css';

interface Designer {
    id: string;
    name: string;
    role: string;
    avatar: string;
    rating: number;
    reviews: number;
    hourlyRate: number;
    experience: string;
    skills: string[];
    portfolio: {
        title: string;
        image: string;
        description: string;
    }[];
    availability: string;
    languages: string[];
    education: string;
    about: string;
    contact: {
        email: string;
        phone: string;
        website: string;
        linkedin: string;
        github: string;
    };
}

interface Message {
    id: string;
    sender: 'user' | 'designer';
    content: string;
    timestamp: Date;
    attachments?: string[];
}

// Mock designers data
const mockDesigners: Designer[] = [
    {
        id: 'd1',
        name: 'Sarah Chen',
        role: 'UI/UX Designer',
        avatar: 'https://source.unsplash.com/random/200x200?portrait&sig=1',
        rating: 4.9,
        reviews: 127,
        hourlyRate: 75,
        experience: '8 years',
        skills: ['Figma', 'Adobe XD', 'Sketch', 'Prototyping', 'User Research'],
        portfolio: [
            {
                title: 'E-commerce Redesign',
                image: 'https://source.unsplash.com/random/800x600?design&sig=1',
                description: 'Complete redesign of an e-commerce platform focusing on user experience and conversion optimization.'
            },
            {
                title: 'Mobile App Design',
                image: 'https://source.unsplash.com/random/800x600?app&sig=2',
                description: 'Design system and UI components for a fintech mobile application.'
            }
        ],
        availability: 'Available for 20 hours/week',
        languages: ['English', 'Mandarin'],
        education: 'Master in Design, Stanford University',
        about: 'Passionate UI/UX designer with a focus on creating intuitive and beautiful digital experiences. Specialized in user research and interaction design.',
        contact: {
            email: 'sarah.chen@example.com',
            phone: '+1 (555) 123-4567',
            website: 'www.sarahchen.design',
            linkedin: 'linkedin.com/in/sarahchen',
            github: 'github.com/sarahchen'
        }
    },
    {
        id: 'd2',
        name: 'Sofia Rodriguez',
        role: 'Brand Designer',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80',
        rating: 4.8,
        reviews: 100,
        experience: '7+ years',
        skills: ['Adobe Illustrator', 'Photoshop', 'InDesign', 'Brand Strategy'],
        portfolio: [
            {
                title: 'Brand Identity for Tech Startup',
                image: 'https://images.unsplash.com/photo-1561070791-2526e3097865?auto=format&fit=crop&w=800&q=80',
                description: 'Brand identity design for a tech startup focusing on simplicity and innovation.'
            },
            {
                title: 'Brand Guidelines for Fashion Brand',
                image: 'https://images.unsplash.com/photo-1561070791-2526e3097865?auto=format&fit=crop&w=800&q=80',
                description: 'Brand guidelines and visual identity for a high-end fashion brand.'
            },
            {
                title: 'Marketing Materials for Retail Brand',
                image: 'https://images.unsplash.com/photo-1561070791-2526e3097865?auto=format&fit=crop&w=800&q=80',
                description: 'Marketing materials for a retail brand focusing on seasonal promotions.'
            },
        ],
        hourlyRate: 55,
        availability: 'Available',
        languages: ['English', 'Spanish', 'French'],
        education: 'Bachelor in Graphic Design, Paris College of Art',
        about: 'Award-winning brand designer with a passion for creating memorable visual identities. Specialized in logo design, brand guidelines, and marketing materials.',
        contact: {
            email: 'sofia.rodriguez@example.com',
            phone: '+1 (555) 987-6543',
            website: 'www.sofiarodriguez.design',
            linkedin: 'linkedin.com/in/sofiarodriguez',
            github: 'github.com/sofiarodriguez'
        }
    },
    {
        id: 'd3',
        name: 'Marcus Johnson',
        role: '3D Artist',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
        rating: 4.7,
        reviews: 80,
        experience: '4+ years',
        skills: ['Blender', 'Maya', 'ZBrush', 'Substance Painter'],
        portfolio: [
            {
                title: 'Character Design for Game',
                image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
                description: 'Character design for a fantasy game focusing on emotional expression and detail.'
            },
            {
                title: 'Product Visualization for Furniture',
                image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
                description: 'Product visualization for a high-end furniture brand focusing on material texture and lighting.'
            },
            {
                title: 'Architectural Rendering for Building',
                image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
                description: 'Architectural rendering for a modern building focusing on light and shadow.'
            },
        ],
        hourlyRate: 65,
        availability: 'Available',
        languages: ['English'],
        education: 'Bachelor in Fine Arts, London College of Art',
        about: 'Creative 3D artist specializing in character design, product visualization, and architectural rendering. Passionate about creating immersive digital experiences.',
        contact: {
            email: 'marcus.johnson@example.com',
            phone: '+44 20 1234 5678',
            website: 'www.marcusjohnson.art',
            linkedin: 'linkedin.com/in/marcusjohnson',
            github: 'github.com/marcusjohnson'
        }
    },
    {
        id: 'd4',
        name: 'Yuki Tanaka',
        role: 'Motion Designer',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
        rating: 4.9,
        reviews: 150,
        experience: '6+ years',
        skills: ['After Effects', 'Cinema 4D', 'Premier Pro', 'Motion Graphics'],
        portfolio: [
            {
                title: 'Explainer Video for Tech Startup',
                image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
                description: 'Explainer video for a tech startup focusing on the benefits of their product.'
            },
            {
                title: 'Brand Animation for Fashion Brand',
                image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
                description: 'Brand animation for a high-end fashion brand focusing on movement and elegance.'
            },
            {
                title: 'Motion Graphics for Advertising',
                image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
                description: 'Motion graphics for a tech advertising campaign focusing on data visualization.'
            },
        ],
        hourlyRate: 70,
        availability: 'Available',
        languages: ['English', 'Japanese'],
        education: 'Master in Animation, Tokyo University',
        about: 'Award-winning motion designer with a unique style that combines traditional Japanese aesthetics with modern digital techniques. Specialized in explainer videos and brand animations.',
        contact: {
            email: 'yuki.tanaka@example.com',
            phone: '+81 3 1234 5678',
            website: 'www.yukitanaka.motion',
            linkedin: 'linkedin.com/in/yukitanaka',
            github: 'github.com/yukitanaka'
        }
    },
    {
        id: 'd5',
        name: 'Emma Wilson',
        role: 'Illustrator',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=300&q=80',
        rating: 4.8,
        reviews: 100,
        experience: '5+ years',
        skills: ['Procreate', 'Adobe Illustrator', 'Photoshop', 'Digital Art'],
        portfolio: [
            {
                title: 'Children\'s Book Illustration',
                image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
                description: 'Illustration for a children\'s book focusing on whimsical characters and vibrant colors.'
            },
            {
                title: 'Editorial Illustration for Magazine',
                image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
                description: 'Editorial illustration for a lifestyle magazine focusing on natural beauty and wellness.'
            },
            {
                title: 'Custom Illustration for Brand',
                image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
                description: 'Custom illustration for a luxury skincare brand focusing on the texture of the skin.'
            },
        ],
        hourlyRate: 50,
        availability: 'Available',
        languages: ['English', 'French'],
        education: 'Bachelor in Fine Arts, Paris College of Art',
        about: 'Versatile illustrator with a distinctive style that blends whimsical elements with sophisticated design. Specialized in children\'s book illustrations, editorial art, and custom illustrations for brands.',
        contact: {
            email: 'emma.wilson@example.com',
            phone: '+33 1 23 45 67 89',
            website: 'www.emmawilson.art',
            linkedin: 'linkedin.com/in/emmawilson',
            github: 'github.com/emmawilson'
        }
    }
];

// Mock messages for chat
const initialMessages: Message[] = [
    {
        id: 'm1', sender: 'designer', content: 'Hi! Thanks for your interest in working together. I\'d love to hear more about your project.', timestamp: new Date(Date.now() - 3600000)
    },
    { id: 'm2', sender: 'user', content: 'Hi! I need a logo for my new tech startup. I have some ideas but would love your input.', timestamp: new Date(Date.now() - 3500000) },
    { id: 'm3', sender: 'designer', content: 'That sounds interesting! Could you tell me more about your startup and the target audience?', timestamp: new Date(Date.now() - 3400000) },
];

const HireDesigner = () => {
    const [selectedDesigner, setSelectedDesigner] = useState<Designer | null>(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [messages, setMessages] = useState<Message[]>(initialMessages);
    const [newMessage, setNewMessage] = useState('');
    const [showChat, setShowChat] = useState(false);
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [isFilterOpen, setIsFilterOpen] = useState(false);
    const [activeFilters, setActiveFilters] = useState({
        role: 'all',
        minRate: 0,
        maxRate: 100,
        availability: 'all'
    });
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const filteredDesigners = mockDesigners.filter(designer =>
        designer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        designer.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
        designer.skills.some(skill => skill.toLowerCase().includes(searchQuery.toLowerCase()))
    );

    // Filter designers based on search query and filters
    useEffect(() => {
        let filtered = [...mockDesigners];

        // Filter by search query
        if (searchQuery) {
            filtered = filtered.filter(designer =>
                designer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                designer.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
                designer.skills.some(skill => skill.toLowerCase().includes(searchQuery.toLowerCase()))
            );
        }

        // Filter by role
        if (activeFilters.role !== 'all') {
            filtered = filtered.filter(designer => designer.role === activeFilters.role);
        }

        // Filter by hourly rate
        filtered = filtered.filter(designer =>
            designer.hourlyRate >= activeFilters.minRate &&
            designer.hourlyRate <= activeFilters.maxRate
        );

        // Filter by availability
        if (activeFilters.availability !== 'all') {
            filtered = filtered.filter(designer => designer.availability === activeFilters.availability);
        }

        setSelectedDesigner(filtered.length > 0 ? filtered[0] : null);
    }, [searchQuery, activeFilters]);

    // Scroll to bottom of messages
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const handleSendMessage = () => {
        if (!newMessage.trim() && !selectedFile) return;

        const userMessage: Message = {
            id: `m${messages.length + 1}`,
            sender: 'user',
            content: newMessage,
            timestamp: new Date()
        };

        setMessages([...messages, userMessage]);
        setNewMessage('');
        setSelectedFile(null);

        // Simulate designer response
        setTimeout(() => {
            const designerResponse: Message = {
                id: `m${messages.length + 2}`,
                sender: 'designer',
                content: 'Thanks for your message! I\'ll get back to you shortly with more details.',
                timestamp: new Date()
            };
            setMessages(prev => [...prev, designerResponse]);
        }, 1000);
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setSelectedFile(e.target.files[0]);
        }
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSendMessage();
        }
    };

    const resetFilters = () => {
        setActiveFilters({
            role: 'all',
            minRate: 0,
            maxRate: 100,
            availability: 'all'
        });
    };

    const getActiveFilterCount = () => {
        let count = 0;
        if (activeFilters.role !== 'all') count++;
        if (activeFilters.minRate > 0 || activeFilters.maxRate < 100) count++;
        if (activeFilters.availability !== 'all') count++;
        return count;
    };

    return (
        <div className="min-h-screen bg-gradient-to-b from-background to-background/95">
            <Navbar />

            <main className="container mx-auto px-4 pt-24 pb-12">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="max-w-7xl mx-auto"
                >
                    <div className="text-center mb-12">
                        <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary via-primary/80 to-primary/60 mb-4">
                            Hire a Designer
                        </h1>
                        <p className="text-muted-foreground max-w-2xl mx-auto">
                            Connect with talented designers for your next project. Browse portfolios, check availability, and start collaborating today.
                        </p>
                    </div>

                    {/* Search and Filters */}
                    <div className="mb-8 space-y-4">
                        {/* Search Bar */}
                        <div className="relative">
                            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                            <input
                                type="text"
                                placeholder="Search designers by name, role, or skills..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-12 pr-4 py-3 rounded-xl bg-white/10 dark:bg-gray-800/10 border border-gray-200/20 dark:border-gray-700/20 focus:outline-none focus:ring-2 focus:ring-primary/50 dark:focus:ring-primary/30 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 backdrop-blur-sm"
                            />
                        </div>

                        {/* Filter Controls */}
                        <div className="flex flex-wrap gap-4">
                            {/* Quick Filter Button */}
                            <Button
                                onClick={() => setIsFilterOpen(!isFilterOpen)}
                                className="flex items-center gap-2"
                                variant="outline"
                            >
                                <Filter className="w-4 h-4" />
                                <span>Filters</span>
                                {getActiveFilterCount() > 0 && (
                                    <Badge variant="secondary" className="ml-1">
                                        {getActiveFilterCount()}
                                    </Badge>
                                )}
                            </Button>

                            {/* Reset Filters */}
                            {getActiveFilterCount() > 0 && (
                                <Button
                                    onClick={resetFilters}
                                    variant="ghost"
                                    size="sm"
                                    className="text-muted-foreground hover:text-foreground"
                                >
                                    Reset Filters
                                </Button>
                            )}
                        </div>

                        {/* Filter Panel */}
                        <AnimatePresence>
                            {isFilterOpen && (
                                <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: 'auto', opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.3 }}
                                    className="overflow-hidden"
                                >
                                    <div className="p-6 rounded-xl bg-white/10 dark:bg-gray-800/10 border border-gray-200/20 dark:border-gray-700/20 backdrop-blur-sm mt-4">
                                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                            {/* Role Filter */}
                                            <div>
                                                <h3 className="text-sm font-medium mb-3 flex items-center gap-2">
                                                    <span className="w-1 h-4 bg-gradient-to-b from-primary to-primary/50 rounded-full" />
                                                    Role
                                                </h3>
                                                <div className="space-y-2">
                                                    {['all', 'UI/UX Designer', 'Brand Designer', '3D Artist', 'Motion Designer', 'Illustrator'].map((role) => (
                                                        <button
                                                            key={role}
                                                            onClick={() => setActiveFilters(prev => ({ ...prev, role }))}
                                                            className={cn(
                                                                "flex items-center justify-between w-full p-2 rounded-lg text-sm transition-all duration-300",
                                                                activeFilters.role === role
                                                                    ? "bg-gradient-to-br from-primary/20 to-primary/10 text-primary shadow-lg shadow-primary/10 border border-primary/30"
                                                                    : "bg-white/10 dark:bg-gray-700/10 text-gray-700 dark:text-gray-300 hover:bg-white/20 dark:hover:bg-gray-700/20 border border-white/10 dark:border-gray-600/10 backdrop-blur-sm"
                                                            )}
                                                        >
                                                            <span>{role === 'all' ? 'All Roles' : role}</span>
                                                            {activeFilters.role === role && (
                                                                <Check className="w-4 h-4" />
                                                            )}
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>

                                            {/* Rate Filter */}
                                            <div>
                                                <h3 className="text-sm font-medium mb-3 flex items-center gap-2">
                                                    <span className="w-1 h-4 bg-gradient-to-b from-primary to-primary/50 rounded-full" />
                                                    Hourly Rate (TND)
                                                </h3>
                                                <div className="space-y-4 bg-white/10 dark:bg-gray-700/10 p-4 rounded-lg border border-white/10 dark:border-gray-600/10 backdrop-blur-sm">
                                                    <div className="flex items-center justify-between text-sm mb-2">
                                                        <span className="text-gray-600 dark:text-gray-300">{activeFilters.minRate} TND</span>
                                                        <span className="text-gray-600 dark:text-gray-300">{activeFilters.maxRate} TND</span>
                                                    </div>
                                                    <input
                                                        type="range"
                                                        min="0"
                                                        max="100"
                                                        value={activeFilters.minRate}
                                                        onChange={(e) => setActiveFilters(prev => ({ ...prev, minRate: parseInt(e.target.value) }))}
                                                        className="w-full"
                                                    />
                                                    <input
                                                        type="range"
                                                        min="0"
                                                        max="100"
                                                        value={activeFilters.maxRate}
                                                        onChange={(e) => setActiveFilters(prev => ({ ...prev, maxRate: parseInt(e.target.value) }))}
                                                        className="w-full"
                                                    />
                                                </div>
                                            </div>

                                            {/* Availability Filter */}
                                            <div>
                                                <h3 className="text-sm font-medium mb-3 flex items-center gap-2">
                                                    <span className="w-1 h-4 bg-gradient-to-b from-primary to-primary/50 rounded-full" />
                                                    Availability
                                                </h3>
                                                <div className="space-y-2">
                                                    {['all', 'Available', 'Limited', 'Unavailable'].map((availability) => (
                                                        <button
                                                            key={availability}
                                                            onClick={() => setActiveFilters(prev => ({ ...prev, availability }))}
                                                            className={cn(
                                                                "flex items-center justify-between w-full p-2 rounded-lg text-sm transition-all duration-300",
                                                                activeFilters.availability === availability
                                                                    ? "bg-gradient-to-br from-primary/20 to-primary/10 text-primary shadow-lg shadow-primary/10 border border-primary/30"
                                                                    : "bg-white/10 dark:bg-gray-700/10 text-gray-700 dark:text-gray-300 hover:bg-white/20 dark:hover:bg-gray-700/20 border border-white/10 dark:border-gray-600/10 backdrop-blur-sm"
                                                            )}
                                                        >
                                                            <span>{availability === 'all' ? 'All Availability' : availability}</span>
                                                            {activeFilters.availability === availability && (
                                                                <Check className="w-4 h-4" />
                                                            )}
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    {/* Designers Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredDesigners.map((designer) => (
                            <motion.div
                                key={designer.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.3 }}
                                className={cn(
                                    "rounded-xl overflow-hidden border transition-all duration-300",
                                    selectedDesigner === designer
                                        ? "border-primary shadow-lg shadow-primary/20"
                                        : "border-gray-200/20 dark:border-gray-700/20 hover:border-primary/50"
                                )}
                            >
                                <div className="relative">
                                    <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/60 z-10" />
                                    <img
                                        src={designer.avatar}
                                        alt={designer.name}
                                        className="w-full h-48 object-cover"
                                    />
                                    <div className="absolute bottom-0 left-0 right-0 p-4 z-20">
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <h3 className="text-xl font-bold text-white">{designer.name}</h3>
                                                <p className="text-white/80">{designer.role}</p>
                                            </div>
                                            <div className="flex items-center gap-1 bg-black/30 px-2 py-1 rounded-full backdrop-blur-sm">
                                                <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                                                <span className="text-white text-sm">{designer.rating}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="p-4 bg-white/10 dark:bg-gray-800/10 backdrop-blur-sm">
                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {designer.skills.slice(0, 3).map((skill, index) => (
                                            <Badge key={index} variant="secondary" className="bg-white/20 dark:bg-gray-700/20 text-xs">
                                                {skill}
                                            </Badge>
                                        ))}
                                        {designer.skills.length > 3 && (
                                            <Badge variant="secondary" className="bg-white/20 dark:bg-gray-700/20 text-xs">
                                                +{designer.skills.length - 3} more
                                            </Badge>
                                        )}
                                    </div>
                                    <div className="flex items-center justify-between mb-4">
                                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                            <Clock className="w-4 h-4" />
                                            <span>{designer.experience}</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                            <DollarSign className="w-4 h-4" />
                                            <span>{designer.hourlyRate} TND/hr</span>
                                        </div>
                                    </div>
                                    <div className="flex gap-2">
                                        <Button
                                            variant="outline"
                                            className="flex-1"
                                            onClick={() => {
                                                setSelectedDesigner(designer);
                                                setShowChat(true);
                                            }}
                                        >
                                            View Profile
                                        </Button>
                                        <Button
                                            className="flex-1 bg-gradient-to-r from-primary via-primary/90 to-primary/80 hover:from-primary/90 hover:via-primary/80 hover:to-primary/70 shadow-lg shadow-primary/20"
                                            onClick={() => {
                                                setSelectedDesigner(designer);
                                                setShowChat(true);
                                            }}
                                        >
                                            Contact
                                        </Button>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Empty State */}
                    {filteredDesigners.length === 0 && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="text-center py-12"
                        >
                            <Sparkles className="h-12 w-12 text-primary/40 mx-auto mb-4" />
                            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                                No designers found
                            </h3>
                            <p className="text-gray-600 dark:text-gray-300">
                                Try adjusting your filters or search query
                            </p>
                        </motion.div>
                    )}
                </motion.div>
            </main>

            {/* Designer Detail Modal */}
            <AnimatePresence>
                {selectedDesigner && (
                    <>
                        {/* Backdrop */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 bg-black/50 z-40"
                            onClick={() => setSelectedDesigner(null)}
                        />

                        {/* Modal */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                            className="fixed inset-4 md:inset-10 z-50 overflow-hidden rounded-xl bg-gradient-to-br from-white/10 to-white/5 dark:from-gray-800/10 dark:to-gray-800/5 backdrop-blur-2xl shadow-2xl border border-white/10 dark:border-gray-700/30"
                        >
                            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(var(--primary-rgb),0.1),transparent_50%)] pointer-events-none" />
                            <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(var(--primary-rgb),0.1),transparent_50%)] pointer-events-none" />
                            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
                            <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
                            <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-transparent via-primary/50 to-transparent" />

                            <div className="relative h-full flex flex-col md:flex-row">
                                {/* Designer Info */}
                                <div className="w-full md:w-1/2 p-6 md:p-8 overflow-y-auto">
                                    <div className="flex items-center justify-between mb-6">
                                        <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary via-primary/80 to-primary/60">
                                            Designer Profile
                                        </h2>
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            onClick={() => setSelectedDesigner(null)}
                                            className="hover:bg-white/10 rounded-full backdrop-blur-sm"
                                        >
                                            <X className="w-5 h-5" />
                                        </Button>
                                    </div>

                                    {selectedDesigner && (
                                        <>
                                            <div className="flex items-start gap-4 mb-6">
                                                <img
                                                    src={selectedDesigner.avatar}
                                                    alt={selectedDesigner.name}
                                                    className="w-20 h-20 rounded-full object-cover border-2 border-primary/30"
                                                />
                                                <div>
                                                    <h3 className="text-2xl font-bold">{selectedDesigner.name}</h3>
                                                    <p className="text-muted-foreground">{selectedDesigner.role}</p>
                                                    <div className="flex items-center gap-1 mt-1">
                                                        <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                                                        <span className="text-sm">{selectedDesigner.rating}</span>
                                                        <span className="text-sm text-muted-foreground ml-2">
                                                            ({selectedDesigner.experience} experience)
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="space-y-6">
                                                <div>
                                                    <h4 className="text-lg font-semibold mb-2 flex items-center gap-2">
                                                        <span className="w-1 h-4 bg-gradient-to-b from-primary to-primary/50 rounded-full" />
                                                        About
                                                    </h4>
                                                    <p className="text-muted-foreground">{selectedDesigner.about}</p>
                                                </div>

                                                <div>
                                                    <h4 className="text-lg font-semibold mb-2 flex items-center gap-2">
                                                        <span className="w-1 h-4 bg-gradient-to-b from-primary to-primary/50 rounded-full" />
                                                        Skills
                                                    </h4>
                                                    <div className="flex flex-wrap gap-2">
                                                        {selectedDesigner.skills.map((skill, index) => (
                                                            <Badge key={index} variant="secondary" className="bg-white/20 dark:bg-gray-700/20">
                                                                {skill}
                                                            </Badge>
                                                        ))}
                                                    </div>
                                                </div>

                                                <div>
                                                    <h4 className="text-lg font-semibold mb-2 flex items-center gap-2">
                                                        <span className="w-1 h-4 bg-gradient-to-b from-primary to-primary/50 rounded-full" />
                                                        Portfolio
                                                    </h4>
                                                    <div className="grid grid-cols-3 gap-2">
                                                        {selectedDesigner.portfolio.map((item, index) => (
                                                            <div key={index} className="relative group">
                                                                <img
                                                                    src={item.image}
                                                                    alt={item.title}
                                                                    className="w-full h-32 object-cover rounded-lg"
                                                                />
                                                                <div className="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center">
                                                                    <p className="text-white text-sm text-center p-2">{item.title}</p>
                                                                </div>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>

                                                <div>
                                                    <h4 className="text-lg font-semibold mb-2 flex items-center gap-2">
                                                        <span className="w-1 h-4 bg-gradient-to-b from-primary to-primary/50 rounded-full" />
                                                        Contact Information
                                                    </h4>
                                                    <div className="space-y-2">
                                                        <div className="flex items-center gap-2">
                                                            <Mail className="w-4 h-4 text-primary" />
                                                            <span>{selectedDesigner.contact.email}</span>
                                                        </div>
                                                        <div className="flex items-center gap-2">
                                                            <Phone className="w-4 h-4 text-primary" />
                                                            <span>{selectedDesigner.contact.phone}</span>
                                                        </div>
                                                        <div className="flex items-center gap-2">
                                                            <Globe className="w-4 h-4 text-primary" />
                                                            <span>{selectedDesigner.contact.website}</span>
                                                        </div>
                                                        <div className="flex items-center gap-2">
                                                            <Linkedin className="w-4 h-4 text-primary" />
                                                            <span>{selectedDesigner.contact.linkedin}</span>
                                                        </div>
                                                        <div className="flex items-center gap-2">
                                                            <Github className="w-4 h-4 text-primary" />
                                                            <span>{selectedDesigner.contact.github}</span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </>
                                    )}
                                </div>

                                {/* Chat Section */}
                                <div className="w-full md:w-1/2 p-6 md:p-8 flex flex-col border-t md:border-t-0 md:border-l border-white/10 dark:border-gray-700/30">
                                    <div className="flex items-center justify-between mb-6">
                                        <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary via-primary/80 to-primary/60">
                                            Chat with {selectedDesigner?.name}
                                        </h2>
                                    </div>

                                    <div className="flex-1 overflow-y-auto mb-4 space-y-4">
                                        {messages.map((message) => (
                                            <div
                                                key={message.id}
                                                className={cn(
                                                    "flex",
                                                    message.sender === 'user' ? "justify-end" : "justify-start"
                                                )}
                                            >
                                                <div
                                                    className={cn(
                                                        "max-w-[80%] rounded-xl p-3",
                                                        message.sender === 'user'
                                                            ? "bg-primary text-white"
                                                            : "bg-white/10 dark:bg-gray-700/10 text-gray-900 dark:text-white"
                                                    )}
                                                >
                                                    {message.content}
                                                    {message.attachments && (
                                                        <div className="mt-2 rounded-lg overflow-hidden">
                                                            <img src={message.attachments[0]} alt="Uploaded file" className="max-w-full h-auto" />
                                                        </div>
                                                    )}
                                                    <div className="text-xs mt-1 opacity-70">
                                                        {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                        <div ref={messagesEndRef} />
                                    </div>

                                    {/* Message Input */}
                                    <div className="messageBox">
                                        <div className="fileUploadWrapper">
                                            <label htmlFor="file">
                                                <Paperclip className="w-5 h-5" />
                                                <span className="tooltip">Attach file</span>
                                            </label>
                                            <input
                                                type="file"
                                                id="file"
                                                name="file"
                                                onChange={handleFileChange}
                                                accept="image/*"
                                            />
                                        </div>
                                        <input
                                            required
                                            placeholder="Message..."
                                            type="text"
                                            id="messageInput"
                                            value={newMessage}
                                            onChange={(e) => setNewMessage(e.target.value)}
                                            onKeyPress={handleKeyPress}
                                        />
                                        <button id="sendButton" onClick={handleSendMessage}>
                                            <Send className="w-5 h-5" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>

            <ChatBot />
        </div>
    );
};

export default HireDesigner; 