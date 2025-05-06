import { useState } from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, Star, Sparkles, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCartStore } from '@/store/cartStore';
import { Product } from '@/data/data';
import { toast } from 'sonner';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const { addItem, removeItem } = useCartStore();
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  // Ensure product.image is used if product.images is not an array
  const productImage = Array.isArray(product.images) && product.images.length > 0
    ? product.images[0]
    : product.image || '/placeholder.svg';

  const handleAddToCart = () => {
    if (!currentUser) {
      toast.error("Please login to add items to your cart");
      navigate('/login');
      return;
    }

    addItem(product);
    toast.success(`${product.title} has been added to your cart.`, {
      action: {
        label: 'Undo',
        onClick: () => {
          removeItem(product.id);
          toast.success(`${product.title} has been removed from your cart.`);
        },
      },
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
      className="group relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(var(--primary),0.1),transparent_50%)] rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <div className="relative bg-background/50 backdrop-blur-xl border border-primary/10 rounded-2xl overflow-hidden shadow-lg transition-all duration-300 group-hover:shadow-xl group-hover:border-primary/20">
        {/* Image Container */}
        <div className="relative aspect-[4/3] overflow-hidden">
          <motion.img
            src={productImage}
            alt={product.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            initial={{ scale: 1 }}
            animate={{ scale: isHovered ? 1.1 : 1 }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/20 to-transparent" />

          {/* Tags */}
          <div className="absolute top-4 left-4 flex gap-2">
            {product.isNew && (
              <span className="px-2 py-1 text-xs font-medium bg-primary/20 text-primary rounded-full backdrop-blur-sm">
                New
              </span>
            )}
            {product.isFeatured && (
              <span className="px-2 py-1 text-xs font-medium bg-primary/20 text-primary rounded-full backdrop-blur-sm">
                Featured
              </span>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div>
              <h3 className="text-lg font-semibold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-foreground via-foreground/90 to-foreground/70">
                {product.title}
              </h3>
              <p className="text-sm text-muted-foreground line-clamp-2">
                {product.description}
              </p>
            </div>
            <div className="flex items-center gap-1 text-primary">
              <Star className="h-4 w-4 fill-current" />
              <span className="text-sm font-medium">4.8</span>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold text-primary">{product.price} TND</span>
              <span className="text-sm text-muted-foreground line-through">{(product.price * 1.2).toFixed(0)} TND</span>
            </div>
            <Button
              variant="outline"
              size="sm"
              className="group/button relative overflow-hidden"
              onClick={handleAddToCart}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-primary/10 to-transparent opacity-0 group-hover/button:opacity-100 transition-opacity duration-300" />
              <div className="relative flex items-center gap-2">
                <ShoppingCart className="h-4 w-4" />
                <span>Add to Cart</span>
              </div>
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
