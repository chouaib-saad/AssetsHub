import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    Clock,
    DollarSign,
    Star,
    Package,
    ArrowLeft,
    MessageSquare,
    Share2,
    Bookmark,
    Calendar,
    CheckCircle2,
    Users,
    Briefcase,
    Award,
    Mail,
    Phone,
    Globe,
    Linkedin,
    Github,
    Sparkles
} from 'lucide-react';
import { useServiceStore } from '@/store/serviceStore';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import Navbar from '@/components/Navbar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

const ServiceDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { getServiceById } = useServiceStore();
    const [service, setService] = useState(getServiceById(id || ''));
    const [activeTab, setActiveTab] = useState('overview');

    useEffect(() => {
        if (!service) {
            navigate('/services');
        }
    }, [service, navigate]);

    if (!service) return null;

    // Mock designer data (in a real app, this would come from an API)
    const designer = {
        name: "Sarah Johnson",
        role: "Senior UI/UX Designer",
        avatar: `https://i.pravatar.cc/150?u=${service.designerId}`,
        rating: 4.9,
        reviews: 120,
        experience: "8+ years",
        completedProjects: 156,
        skills: ["UI/UX Design", "Figma", "Adobe XD", "Prototyping", "User Research"],
        bio: "Passionate UI/UX designer with a focus on creating intuitive and beautiful digital experiences. Specialized in mobile app design and web interfaces.",
        availability: "Available for new projects",
        languages: ["English", "French"],
        location: "New York, USA",
        email: "sarah.johnson@example.com",
        phone: "+1 (555) 123-4567",
        website: "www.sarahjohnson.design",
        linkedin: "linkedin.com/in/sarahjohnson",
        github: "github.com/sarahjohnson",
        portfolio: [
            "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&w=800&q=80"
        ]
    };

    return (
        <div className="min-h-screen flex flex-col dark:bg-gray-950">
            <Navbar />

            <main className="flex-1 container mx-auto px-4 py-8">
                <div className="max-w-7xl mx-auto">
                    {/* Back Button */}
                    <motion.button
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        onClick={() => navigate('/services')}
                        className="flex items-center gap-2 text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-primary transition-colors mb-8"
                    >
                        <ArrowLeft className="w-5 h-5" />
                        <span>Back to Services</span>
                    </motion.button>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Main Content */}
                        <div className="lg:col-span-2 space-y-8">
                            {/* Hero Section */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="relative rounded-2xl overflow-hidden"
                            >
                                <img
                                    src={service.image}
                                    alt={service.title}
                                    className="w-full h-[400px] object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                                <div className="absolute bottom-0 left-0 p-6 text-white">
                                    <div className="flex items-center gap-2 mb-2">
                                        <Badge variant="outline" className="bg-white/20 text-white border-white/30">
                                            {service.category}
                                        </Badge>
                                        {service.isFeatured && (
                                            <Badge variant="outline" className="bg-primary/20 text-white border-primary/30">
                                                <Sparkles className="w-3 h-3 mr-1" />
                                                Featured
                                            </Badge>
                                        )}
                                    </div>
                                    <h1 className="text-3xl font-bold mb-2">{service.title}</h1>
                                    <p className="text-gray-200">{service.description}</p>
                                </div>
                            </motion.div>

                            {/* Tabs Navigation */}
                            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                                <TabsList className="grid grid-cols-4 w-full">
                                    <TabsTrigger value="overview">Overview</TabsTrigger>
                                    <TabsTrigger value="deliverables">Deliverables</TabsTrigger>
                                    <TabsTrigger value="process">Process</TabsTrigger>
                                    <TabsTrigger value="faq">FAQ</TabsTrigger>
                                </TabsList>

                                {/* Overview Tab */}
                                <TabsContent value="overview" className="mt-6">
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.1 }}
                                        className="bg-white dark:bg-gray-800 rounded-2xl p-6 space-y-6 border border-gray-200 dark:border-gray-700"
                                    >
                                        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">Service Overview</h2>

                                        {/* Key Information */}
                                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                            <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                                                <Clock className="w-5 h-5" />
                                                <span>{service.duration}</span>
                                            </div>
                                            <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                                                <DollarSign className="w-5 h-5" />
                                                <span>{service.price} TND</span>
                                            </div>
                                            <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                                                <Star className="w-5 h-5 text-yellow-400" />
                                                <span>4.9</span>
                                            </div>
                                            <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                                                <Package className="w-5 h-5" />
                                                <span>{service.severity} Priority</span>
                                            </div>
                                        </div>

                                        <Separator />

                                        {/* Description */}
                                        <div>
                                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">About This Service</h3>
                                            <p className="text-gray-600 dark:text-gray-300">
                                                This {service.category.toLowerCase()} service is designed to help you achieve your goals with professional quality and attention to detail.
                                                Whether you're looking to enhance your brand, improve user experience, or create engaging content,
                                                this service provides a comprehensive solution tailored to your specific needs.
                                            </p>
                                            <p className="text-gray-600 dark:text-gray-300 mt-4">
                                                With {service.duration} of dedicated work, you'll receive high-quality deliverables that meet industry standards
                                                and exceed your expectations. The service is suitable for businesses of all sizes, from startups to established enterprises.
                                            </p>
                                        </div>

                                        {/* Why Choose This Service */}
                                        <div>
                                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Why Choose This Service</h3>
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                <div className="flex items-start gap-3 p-4 rounded-lg bg-gray-50 dark:bg-gray-700">
                                                    <CheckCircle2 className="w-5 h-5 text-primary mt-1" />
                                                    <div>
                                                        <h4 className="font-medium text-gray-900 dark:text-white">Professional Quality</h4>
                                                        <p className="text-sm text-gray-600 dark:text-gray-300">Deliverables that meet industry standards and best practices.</p>
                                                    </div>
                                                </div>
                                                <div className="flex items-start gap-3 p-4 rounded-lg bg-gray-50 dark:bg-gray-700">
                                                    <CheckCircle2 className="w-5 h-5 text-primary mt-1" />
                                                    <div>
                                                        <h4 className="font-medium text-gray-900 dark:text-white">Customized Solution</h4>
                                                        <p className="text-sm text-gray-600 dark:text-gray-300">Tailored to your specific needs and requirements.</p>
                                                    </div>
                                                </div>
                                                <div className="flex items-start gap-3 p-4 rounded-lg bg-gray-50 dark:bg-gray-700">
                                                    <CheckCircle2 className="w-5 h-5 text-primary mt-1" />
                                                    <div>
                                                        <h4 className="font-medium text-gray-900 dark:text-white">Timely Delivery</h4>
                                                        <p className="text-sm text-gray-600 dark:text-gray-300">Completed within the agreed timeframe.</p>
                                                    </div>
                                                </div>
                                                <div className="flex items-start gap-3 p-4 rounded-lg bg-gray-50 dark:bg-gray-700">
                                                    <CheckCircle2 className="w-5 h-5 text-primary mt-1" />
                                                    <div>
                                                        <h4 className="font-medium text-gray-900 dark:text-white">Ongoing Support</h4>
                                                        <p className="text-sm text-gray-600 dark:text-gray-300">Assistance and revisions to ensure your satisfaction.</p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                </TabsContent>

                                {/* Deliverables Tab */}
                                <TabsContent value="deliverables" className="mt-6">
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.1 }}
                                        className="bg-white dark:bg-gray-800 rounded-2xl p-6 space-y-6"
                                    >
                                        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">What You'll Receive</h2>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            {service.deliverables.map((deliverable, index) => (
                                                <div
                                                    key={index}
                                                    className="flex items-start gap-3 p-4 rounded-lg bg-gray-50 dark:bg-gray-700"
                                                >
                                                    <Package className="w-5 h-5 text-primary mt-1" />
                                                    <div>
                                                        <h4 className="font-medium text-gray-900 dark:text-white">{deliverable}</h4>
                                                        <p className="text-sm text-gray-600 dark:text-gray-300">
                                                            High-quality {deliverable.toLowerCase()} delivered in the requested format.
                                                        </p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>

                                        <Separator />

                                        <div>
                                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">File Formats</h3>
                                            <div className="flex flex-wrap gap-2">
                                                <Badge variant="outline">Figma</Badge>
                                                <Badge variant="outline">Adobe XD</Badge>
                                                <Badge variant="outline">Sketch</Badge>
                                                <Badge variant="outline">PDF</Badge>
                                                <Badge variant="outline">PNG</Badge>
                                                <Badge variant="outline">JPG</Badge>
                                                <Badge variant="outline">AI</Badge>
                                                <Badge variant="outline">PSD</Badge>
                                            </div>
                                        </div>
                                    </motion.div>
                                </TabsContent>

                                {/* Process Tab */}
                                <TabsContent value="process" className="mt-6">
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.1 }}
                                        className="bg-white dark:bg-gray-800 rounded-2xl p-6 space-y-6"
                                    >
                                        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">How It Works</h2>

                                        <div className="space-y-6">
                                            <div className="flex gap-4">
                                                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold">
                                                    1
                                                </div>
                                                <div>
                                                    <h3 className="text-lg font-medium text-gray-900 dark:text-white">Initial Consultation</h3>
                                                    <p className="text-gray-600 dark:text-gray-300">
                                                        We'll start with a detailed discussion about your requirements, goals, and expectations.
                                                        This helps us understand your vision and create a tailored plan.
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="flex gap-4">
                                                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold">
                                                    2
                                                </div>
                                                <div>
                                                    <h3 className="text-lg font-medium text-gray-900 dark:text-white">Planning & Strategy</h3>
                                                    <p className="text-gray-600 dark:text-gray-300">
                                                        Based on our discussion, we'll develop a comprehensive strategy and timeline for your project.
                                                        You'll receive a detailed proposal outlining the approach and deliverables.
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="flex gap-4">
                                                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold">
                                                    3
                                                </div>
                                                <div>
                                                    <h3 className="text-lg font-medium text-gray-900 dark:text-white">Design & Development</h3>
                                                    <p className="text-gray-600 dark:text-gray-300">
                                                        Our team will work on your project according to the agreed plan. We'll provide regular updates
                                                        and seek your feedback at key milestones to ensure we're on the right track.
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="flex gap-4">
                                                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold">
                                                    4
                                                </div>
                                                <div>
                                                    <h3 className="text-lg font-medium text-gray-900 dark:text-white">Review & Refinement</h3>
                                                    <p className="text-gray-600 dark:text-gray-300">
                                                        You'll receive the initial deliverables for review. We'll incorporate your feedback and make
                                                        any necessary adjustments to ensure the final result meets your expectations.
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="flex gap-4">
                                                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold">
                                                    5
                                                </div>
                                                <div>
                                                    <h3 className="text-lg font-medium text-gray-900 dark:text-white">Final Delivery</h3>
                                                    <p className="text-gray-600 dark:text-gray-300">
                                                        Once you're satisfied with the results, we'll deliver the final files and provide any
                                                        additional guidance or support you may need.
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                </TabsContent>

                                {/* FAQ Tab */}
                                <TabsContent value="faq" className="mt-6">
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.1 }}
                                        className="bg-white dark:bg-gray-800 rounded-2xl p-6 space-y-6"
                                    >
                                        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">Frequently Asked Questions</h2>

                                        <div className="space-y-4">
                                            <div className="p-4 rounded-lg bg-gray-50 dark:bg-gray-700">
                                                <h3 className="font-medium text-gray-900 dark:text-white">How long does it take to complete this service?</h3>
                                                <p className="text-gray-600 dark:text-gray-300 mt-2">
                                                    The duration of this service is {service.duration}. However, the actual timeline may vary depending on the complexity of your project and your feedback cycles.
                                                </p>
                                            </div>

                                            <div className="p-4 rounded-lg bg-gray-50 dark:bg-gray-700">
                                                <h3 className="font-medium text-gray-900 dark:text-white">Do you offer revisions?</h3>
                                                <p className="text-gray-600 dark:text-gray-300 mt-2">
                                                    Yes, we offer a limited number of revision rounds to ensure you're satisfied with the final deliverables. Additional revisions may be available for an extra fee.
                                                </p>
                                            </div>

                                            <div className="p-4 rounded-lg bg-gray-50 dark:bg-gray-700">
                                                <h3 className="font-medium text-gray-900 dark:text-white">What file formats do you provide?</h3>
                                                <p className="text-gray-600 dark:text-gray-300 mt-2">
                                                    We provide deliverables in various formats including Figma, Adobe XD, Sketch, PDF, PNG, JPG, AI, and PSD. If you need a specific format, please let us know during the initial consultation.
                                                </p>
                                            </div>

                                            <div className="p-4 rounded-lg bg-gray-50 dark:bg-gray-700">
                                                <h3 className="font-medium text-gray-900 dark:text-white">Do you offer ongoing support after delivery?</h3>
                                                <p className="text-gray-600 dark:text-gray-300 mt-2">
                                                    Yes, we offer a limited period of support after delivery to address any questions or issues you may have. Extended support packages are also available for purchase.
                                                </p>
                                            </div>
                                        </div>
                                    </motion.div>
                                </TabsContent>
                            </Tabs>
                        </div>

                        {/* Sidebar */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.2 }}
                            className="space-y-6"
                        >
                            {/* Action Card */}
                            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 space-y-6 border border-gray-200 dark:border-gray-700">
                                <div className="flex items-center justify-between">
                                    <span className="text-2xl font-bold text-gray-900 dark:text-white">
                                        {service.price} TND
                                    </span>
                                    <span className="text-gray-500 dark:text-gray-400">/ {service.duration}</span>
                                </div>

                                <div className="space-y-4">
                                    <Button className="w-full" size="lg">
                                        Order Now
                                    </Button>
                                    <Button variant="outline" className="w-full" size="lg">
                                        <MessageSquare className="w-5 h-5 mr-2" />
                                        Contact Designer
                                    </Button>
                                </div>

                                <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
                                    <Button variant="ghost" size="sm">
                                        <Share2 className="w-5 h-5 mr-2" />
                                        Share
                                    </Button>
                                    <Button variant="ghost" size="sm">
                                        <Bookmark className="w-5 h-5 mr-2" />
                                        Save
                                    </Button>
                                </div>
                            </div>

                            {/* Designer Info */}
                            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 space-y-6 border border-gray-200 dark:border-gray-700 mt-8">
                                <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">About the Designer</h2>
                                <div className="flex items-center gap-4 mb-6">
                                    <Avatar className="h-16 w-16">
                                        <AvatarImage src={designer.avatar} alt={designer.name} />
                                        <AvatarFallback>{designer.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                                    </Avatar>
                                    <div>
                                        <h4 className="font-medium text-gray-900 dark:text-white">{designer.name}</h4>
                                        <p className="text-sm text-gray-500 dark:text-gray-400">{designer.role}</p>
                                        <div className="flex items-center gap-1 mt-1">
                                            <Star className="w-4 h-4 text-yellow-400" />
                                            <span className="text-sm text-gray-600 dark:text-gray-300">{designer.rating} ({designer.reviews} reviews)</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                                        <Briefcase className="w-4 h-4" />
                                        <span>{designer.experience} experience</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                                        <CheckCircle2 className="w-4 h-4" />
                                        <span>{designer.completedProjects} projects completed</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                                        <Calendar className="w-4 h-4" />
                                        <span>{designer.availability}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                                        <Globe className="w-4 h-4" />
                                        <span>{designer.location}</span>
                                    </div>
                                </div>

                                <Separator className="my-4" />

                                <div>
                                    <h4 className="font-medium text-gray-900 dark:text-white mb-2">Skills</h4>
                                    <div className="flex flex-wrap gap-2">
                                        {designer.skills.map((skill, index) => (
                                            <Badge key={index} variant="secondary">{skill}</Badge>
                                        ))}
                                    </div>
                                </div>

                                <Separator className="my-4" />

                                <div>
                                    <h4 className="font-medium text-gray-900 dark:text-white mb-2">Contact Information</h4>
                                    <div className="space-y-2">
                                        <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                                            <Mail className="w-4 h-4" />
                                            <span>{designer.email}</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                                            <Phone className="w-4 h-4" />
                                            <span>{designer.phone}</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                                            <Globe className="w-4 h-4" />
                                            <span>{designer.website}</span>
                                        </div>
                                    </div>
                                </div>

                                <Separator className="my-4" />

                                <div>
                                    <h4 className="font-medium text-gray-900 dark:text-white mb-2">Social Profiles</h4>
                                    <div className="flex gap-2">
                                        <Button variant="outline" size="icon">
                                            <Linkedin className="w-4 h-4" />
                                        </Button>
                                        <Button variant="outline" size="icon">
                                            <Github className="w-4 h-4" />
                                        </Button>
                                    </div>
                                </div>
                            </div>

                            {/* Portfolio Preview */}
                            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6">
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Portfolio Preview</h3>
                                <div className="grid grid-cols-3 gap-2">
                                    {designer.portfolio.map((image, index) => (
                                        <div key={index} className="aspect-square rounded-lg overflow-hidden">
                                            <img src={image} alt={`Portfolio ${index + 1}`} className="w-full h-full object-cover" />
                                        </div>
                                    ))}
                                </div>
                                <Button variant="link" className="w-full mt-4">
                                    View Full Portfolio
                                </Button>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default ServiceDetail; 