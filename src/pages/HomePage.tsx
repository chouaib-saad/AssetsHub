import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Users, Briefcase } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { getFeaturedProducts, getFeaturedServices } from '@/data/data';
import ProductCard from '@/components/ProductCard';
import ServiceCard from '@/components/ServiceCard';
import '../styles/HomePage.css';

export const HomePage: React.FC = () => {
    const featuredProducts = getFeaturedProducts().slice(0, 6);
    const featuredServices = getFeaturedServices().slice(0, 3);

    return (
        <div className="home-page">
            {/* Hero Section with Spline */}
            <section className="hero-section">
                <div className="hero-content">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="hero-title"
                    >
                        Discover Premium Design Assets
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="hero-subtitle"
                    >
                        Your one-stop marketplace for high-quality digital assets
                    </motion.p>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="hero-buttons"
                    >
                        <Button
                            asChild
                            size="lg"
                            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                        >
                            <Link to="/products">
                                Explore Assets
                                <ArrowRight className="ml-2 h-5 w-5" />
                            </Link>
                        </Button>
                        <Button
                            asChild
                            size="lg"
                            variant="outline"
                            className="border-2 hover:bg-white/10"
                        >
                            <Link to="/hire-designer">
                                Hire Designer
                                <Briefcase className="ml-2 h-5 w-5" />
                            </Link>
                        </Button>
                    </motion.div>
                </div>
                <div className="hero-spline">
                    <iframe
                        src='https://my.spline.design/glowingplanetparticles-u12AK6v7OMQyCOlcKJU0Erlw/'
                        frameBorder='0'
                        width='100%'
                        height='100%'
                        title="3D Hero Animation"
                    />
                </div>
            </section>

            {/* Featured Products */}
            <section className="featured-section">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="section-title"
                >
                    Featured Products
                </motion.h2>
                <div className="products-grid">
                    {featuredProducts.map((product, index) => (
                        <motion.div
                            key={product.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                        >
                            <ProductCard product={product} />
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Featured Services */}
            <section className="py-20 bg-gradient-to-b from-gray-900 to-gray-950">
                <div className="container mx-auto px-4">
                    <div className="flex justify-between items-center mb-12">
                        <div>
                            <h2 className="text-3xl font-bold text-white mb-2">Top Designers</h2>
                            <p className="text-gray-400">Work with talented professionals</p>
                        </div>
                        <Button asChild variant="outline">
                            <Link to="/services">View All</Link>
                        </Button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {featuredServices.map((service) => (
                            <motion.div
                                key={service.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5 }}
                                viewport={{ once: true }}
                            >
                                <ServiceCard service={service} />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-20 bg-gradient-to-b from-gray-950 to-black">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                            viewport={{ once: true }}
                            className="bg-gradient-to-br from-blue-600/10 to-purple-600/10 rounded-2xl p-8 text-center"
                        >
                            <Star className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
                            <h3 className="text-4xl font-bold text-white mb-2">10K+</h3>
                            <p className="text-gray-400">Premium Assets</p>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            viewport={{ once: true }}
                            className="bg-gradient-to-br from-blue-600/10 to-purple-600/10 rounded-2xl p-8 text-center"
                        >
                            <Users className="w-12 h-12 text-blue-500 mx-auto mb-4" />
                            <h3 className="text-4xl font-bold text-white mb-2">50K+</h3>
                            <p className="text-gray-400">Active Users</p>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.4 }}
                            viewport={{ once: true }}
                            className="bg-gradient-to-br from-blue-600/10 to-purple-600/10 rounded-2xl p-8 text-center"
                        >
                            <Briefcase className="w-12 h-12 text-purple-500 mx-auto mb-4" />
                            <h3 className="text-4xl font-bold text-white mb-2">1K+</h3>
                            <p className="text-gray-400">Pro Designers</p>
                        </motion.div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default HomePage; 