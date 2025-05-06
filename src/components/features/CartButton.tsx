import { ShoppingCart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCartStore } from '@/store/cartStore';
import { useAuth } from '@/contexts/AuthContext';

const CartButton = () => {
  const { items } = useCartStore();
  const { currentUser } = useAuth();
  const itemCount = items.reduce((total, item) => total + item.quantity, 0);

  if (!currentUser) {
    return null;
  }

  return (
    <Link to="/cart" className="relative inline-block">
      <ShoppingCart className="w-6 h-6 text-gray-600 dark:text-gray-300" />
      {itemCount > 0 && (
        <span className="absolute -top-2 -right-2 text-xs bg-primary text-white rounded-full w-5 h-5 flex items-center justify-center">
          {itemCount}
        </span>
      )}
    </Link>
  );
};

export default CartButton;
