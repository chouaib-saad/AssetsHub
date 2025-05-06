import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom'; // Import useNavigate
import ProductCard from '../components/ProductCard';
import ServiceCard from '../components/ServiceCard';
import CategoryFilter from '../components/CategoryFilter';
import SplineHero from '../components/SplineHero';
import ChatBot from '../components/ChatBot';
import SpaceButton from '../components/SpaceButton';
import RedirectButton from '@/components/RedirectButton';

import {
  getFeaturedProducts,
  getFeaturedServices,
  categories,
  Category
} from '../data/data';
import { Button } from "../components/ui/button";
import { ArrowRight } from 'lucide-react';

const Index = () => {
  // Get featured products and services
  const featuredProducts = getFeaturedProducts();
  const featuredServices = getFeaturedServices();

  // Category filter state
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);

  // Initialize useNavigate
  const navigate = useNavigate();

  // Filtered products
  const filteredProducts = selectedCategory
    ? featuredProducts.filter(product => product.category === selectedCategory)
    : featuredProducts;

  return (
    <div className="min-h-screen flex flex-col dark:bg-gray-950">
      {/* Hero Section */}
      <div className="hero-container mt-16">
        <SplineHero />

        <div className="hero-content">
          <h1 className="hero-title text-white">
            Digital Assets for Creative Minds
          </h1>
          <p className="hero-subtitle text-gray-200">
            Discover professional design resources and hire expert designers for your next project
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            {/* Updated SpaceButton with navigation */}
            <SpaceButton text="EXPLORE ASSETS" onClick={() => navigate('/services')} />
            <Link to="/services">
              <Button size="lg" variant="outline" className="bg-white/10 backdrop-blur-sm text-white border-white/20 hover:bg-white/20">
                Hire a Designer
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="container mx-auto px-4 pt-12">
        {/* Categories */}
        <section className="mb-16">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold dark:text-white">Browse Categories</h2>
            <Link to="/products" className="text-primary flex items-center gap-2 hover:underline">
              View All <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {categories.map((category) => (
              <Link
                key={category.id}
                to={`/products?category=${category.id}`}
                className="p-6 rounded-xl border border-gray-200 dark:border-gray-800 hover:border-primary dark:hover:border-primary hover:shadow-md dark:hover:shadow-gray-800/20 transition-all flex flex-col items-center text-center gap-3 dark:bg-gray-900"
              >
                <span className="text-4xl">{category.icon}</span>
                <span className="font-medium dark:text-white">{category.name}</span>
              </Link>
            ))}
          </div>
        </section>

        {/* Featured Products */}
        <section className="mb-16">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-3xl font-bold dark:text-white">Featured Products</h2>
            <Link to="/products" className="text-primary flex items-center gap-2 hover:underline">
              View All <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <CategoryFilter
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* Featured Services */}
        <section className="mb-16">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold dark:text-white">Design Services</h2>
            <Link to="/services" className="text-primary flex items-center gap-2 hover:underline">
              View All <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredServices.map(service => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link to="/services">
              <Button size="lg">Browse All Services</Button>
            </Link>
          </div>
        </section>

        {/* Join as Designer CTA */}
        <section className="my-24">
          <div className="relative rounded-2xl overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent opacity-90"></div>
            <div className="relative p-8 md:p-12 lg:p-16 flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="text-white max-w-2xl">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Join Our Designer Community</h2>
                <p className="text-lg mb-6">
                  Showcase your work, sell digital products, and get hired for freelance design projects.
                </p>
                <Link to="/join-as-designer">
                  <Button size="lg" variant="secondary" className="bg-white text-primary hover:bg-gray-100">
                    Become a Designer
                  </Button>
                </Link>
              </div>
              <div className="w-full max-w-xs">
                <div className="glass-card p-6 aspect-square flex flex-col justify-center items-center">
                  <div className="mb-4 w-16 h-16 rounded-full bg-white flex items-center justify-center">
                    <span className="text-2xl">🚀</span>
                  </div>
                  <div className="text-center text-white">
                    <h3 className="text-xl font-bold mb-2">Grow Your Income</h3>
                    <p className="text-sm opacity-80">Earn money from your creative work</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        
      </main>

      {/* ChatBot */}
      <ChatBot />
    </div>
  );
};

export default Index;