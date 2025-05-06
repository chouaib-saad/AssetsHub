import { Link, useNavigate } from 'react-router-dom';
import { Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCartStore } from '@/store/cartStore';
import { ThemeToggle } from '@/components/ThemeToggle';
import CartButton from '@/components/features/CartButton';
import { useAuth } from '@/contexts/AuthContext';

const Navbar = () => {
    const { items } = useCartStore();
    const { currentUser, logout } = useAuth();
    const navigate = useNavigate();
    const cartItemsCount = items.reduce((total, item) => total + item.quantity, 0);

    const handleLogout = async () => {
        try {
            await logout();
            navigate('/login');
        } catch (error) {
            console.error('Logout failed', error);
        }
    };

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-gray-950/80 backdrop-blur-sm border-b border-gray-200 dark:border-gray-800">
            <div className="container mx-auto px-4">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold">
                            AH
                        </div>
                        <span className="text-xl font-bold">AssetHub</span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-6">
                        <Link to="/products" className="text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-primary">
                            Products
                        </Link>
                        <Link to="/services" className="text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-primary">
                            Services
                        </Link>
                        <Link to="/join-as-designer" className="text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-primary">
                            Join as Designer
                        </Link>
                        <Link to="/about" className="text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-primary">
                            About
                        </Link>
                    </div>

                    {/* Right Side Actions */}
                    <div className="flex items-center gap-4">
                        <ThemeToggle />
                        {currentUser && <CartButton />}
                        {currentUser ? (
                            <>
                                <span className="text-sm text-gray-700 dark:text-gray-300">
                                    Hello, {currentUser.displayName || currentUser.email}!
                                </span>
                                <Button onClick={handleLogout} variant="outline">Logout</Button>
                            </>
                        ) : (
                            <Link to="/login">
                                <Button variant="outline">Login</Button>
                            </Link>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <button className="md:hidden p-2">
                        <Menu className="h-6 w-6" />
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
