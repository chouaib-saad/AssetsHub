import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { MessageSquare, Star, Clock, Package, DollarSign, ArrowRight, Sparkles } from 'lucide-react';
import { Service } from '@/types/index';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useTheme } from '@/components/theme-provider';

interface ServiceCardProps {
  service: Service;
  className?: string;
}

const ServiceCard = ({ service, className }: ServiceCardProps) => {
  const { theme } = useTheme(); // Use the useTheme hook to access the theme

  return (
    <Link to={`/services/${service.id}`} className="block">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ y: -5 }}
        className={cn(
          "group relative overflow-hidden rounded-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700",
          className
        )}
      >
        {/* Featured Badge */}
        {service.isFeatured && (
          <div className="absolute top-4 right-4">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="flex items-center gap-1 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium"
            >
              <Sparkles className="w-4 h-4" />
              <span>Featured</span>
            </motion.div>
          </div>
        )}

        {/* Image */}
        <div className="relative h-48 overflow-hidden">
          <img
            src={service.image}
            alt={service.title}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="mb-4">
            {/* Ensure service.title is valid, fallback to 'Untitled Service' if undefined */}
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              {service.title || 'Untitled Service'}
            </h3>
            <p className="text-gray-600 dark:text-gray-300 text-sm line-clamp-2">
              {service.description}
            </p>
          </div>

          {/* Details */}
          <div className="flex items-center gap-4 mb-4 text-sm text-gray-600 dark:text-gray-300">
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              <span>{service.duration}</span>
            </div>
            <div className="flex items-center gap-1">
              <DollarSign className="w-4 h-4" />
              <span>{service.price} TND</span>
            </div>
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 text-yellow-400" />
              <span>4.9</span>
            </div>
          </div>

          {/* Deliverables */}
          <div className="mb-6">
            <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-2">
              Deliverables
            </h4>
            <div className="flex flex-wrap gap-2">
              {/* Ensure deliverables is an array before mapping */}
              {Array.isArray(service.deliverables) && service.deliverables.length > 0 ? (
                service.deliverables.map((deliverable, index) => (
                  <span
                    key={index}
                    className="px-2 py-1 rounded-full bg-gray-100 dark:bg-gray-700 text-xs text-gray-600 dark:text-gray-300"
                  >
                    {deliverable}
                  </span>
                ))
              ) : (
                <span className="text-xs text-gray-500">No deliverables available</span>
              )}
            </div>
          </div>

          {/* Action Button */}
          <Button
            className="w-full group/button relative overflow-hidden"
            style={{
              backgroundColor: theme === 'dark' ? '#ffffff' : '#000000',
              color: theme === 'dark' ? '#000000' : '#ffffff',
            }}
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              View Details
              <ArrowRight className="w-4 h-4 transition-transform group-hover/button:translate-x-1" />
            </span>
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-primary to-primary/80"
              initial={{ x: '-100%' }}
              whileHover={{ x: 0 }}
              transition={{ duration: 0.3 }}
            />
          </Button>
        </div>

        {/* Category badge */}
        <div className="absolute top-4 left-4 bg-black/50 backdrop-blur-sm px-3 py-1 rounded-full">
          <span className="text-xs text-white font-medium">{service.category}</span>
        </div>
      </motion.div>
    </Link>
  );
};

export default ServiceCard;
