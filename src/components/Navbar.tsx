import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ThemeToggle } from "./ThemeToggle";
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner';
import { useTheme } from '@/components/theme-provider';

import {
  Search,
  ShoppingCart,
  Menu,
  X,
  LogIn,
  LogOut,
  User
} from 'lucide-react';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const { currentUser, logout , username } = useAuth();
  const navigate = useNavigate(); // ✅ must be inside the component
  const { theme } = useTheme();

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const toggleSearch = () => setIsSearchOpen(!isSearchOpen);

  const handleLogout = async () => {
    try {
      await logout();
      toast.success("Successfully logged out!");
      navigate('/login');
    } catch (error) {
      console.error('Logout failed', error);
      toast.error("Logout failed. Please try again.");
    }
  };
  

  return (
    <nav className="py-4 px-4 md:px-8 bg-white dark:bg-gray-900 bg-opacity-95 dark:bg-opacity-95 backdrop-blur-md fixed top-0 left-0 w-full z-50 shadow-sm dark:shadow-gray-800/20">
      <div className="container mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold text-lg">
            AH
          </div>
          <span className="text-xl font-bold dark:text-white">AssetHub</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-6">
          <Link to="/products" className="text-gray-700 dark:text-gray-200 hover:text-primary dark:hover:text-primary transition-colors">
            Products
          </Link>
          <Link to="/services" className="text-gray-700 dark:text-gray-200 hover:text-primary dark:hover:text-primary transition-colors">
            Services
          </Link>
          <Link to="/hire-designers" className="text-gray-700 dark:text-gray-200 hover:text-primary dark:hover:text-primary transition-colors">
            Hire Designers
          </Link>
          <Link to="/about" className="text-gray-700 dark:text-gray-200 hover:text-primary dark:hover:text-primary transition-colors">
            About
          </Link>
        </div>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={toggleSearch}>
            <Search className="h-5 w-5" />
          </Button>
          <Link to="/cart">
            <Button variant="ghost" size="icon">
              <ShoppingCart className="h-5 w-5" />
            </Button>
          </Link>
          <ThemeToggle />
          {currentUser ? (
            <>
              <Link to="/profile">
                <Button variant="ghost" size="icon" title="Profile">
                  <User className="h-5 w-5" />
                </Button>
              </Link>
              <span className="text-sm text-gray-600 dark:text-gray-300 hidden md:inline">
               <h1> Hello, {username} ! </h1>
              </span>
              {currentUser?.email === 'admin@gmail.com' && (
                <Link
                  to="/admin"
                  className="px-4 py-2 rounded"
                  style={{
                    backgroundColor: theme === 'dark' ? '#374151' : '#FFFFFF',
                    color: theme === 'dark' ? '#FFFFFF' : '#1F2937',
                    border: theme === 'dark' ? '1px solid #4B5563' : '1px solid #D1D5DB',
                  }}
                >
                  Admin Dashboard
                </Link>
              )}
              <Button onClick={handleLogout} variant="outline" size="sm" className="gap-2">
                <LogOut className="h-4 w-4" />
                Logout
              </Button>
            </>
          ) : (
            <>
              <Link to="/login">
                <Button variant="outline" size="sm" className="gap-2">
                  <LogIn className="h-4 w-4" />
                  Login
                </Button>
              </Link>
              <Link to="/signup">
                <Button variant="outline" size="sm" className="gap-2">
                  <LogIn className="h-4 w-4" />
                  Sign Up
                </Button>
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <div className="flex md:hidden items-center gap-4">
          <Button variant="ghost" size="icon" onClick={toggleSearch}>
            <Search className="h-5 w-5" />
          </Button>
          <Link to="/cart">
            <Button variant="ghost" size="icon">
              <ShoppingCart className="h-5 w-5" />
            </Button>
          </Link>
          <ThemeToggle />
          {currentUser && (
            <Link to="/profile">
              <Button variant="ghost" size="icon" title="Profile">
                <User className="h-5 w-5" />
              </Button>
            </Link>
          )}
          <Button variant="ghost" size="icon" onClick={toggleMenu}>
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {/* Search Overlay */}
      {isSearchOpen && (
        <div className="absolute top-full left-0 w-full bg-white dark:bg-gray-900 p-4 shadow-md dark:shadow-gray-800/20 animate-fade-in">
          <div className="container mx-auto flex gap-2">
            <Input
              type="text"
              placeholder="Search products, services, or designers..."
              className="flex-grow"
              autoFocus
            />
            <Button>Search</Button>
            <Button variant="ghost" size="icon" onClick={toggleSearch}>
              <X className="h-5 w-5" />
            </Button>
          </div>
        </div>
      )}

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white dark:bg-gray-900 shadow-md dark:shadow-gray-800/20 animate-fade-in">
          <div className="container mx-auto p-4 flex flex-col gap-3">
            <Link to="/products" className="py-2 px-4 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md" onClick={toggleMenu}>
              Products
            </Link>
            <Link to="/services" className="py-2 px-4 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md" onClick={toggleMenu}>
              Services
            </Link>
            <Link to="/hire-designers" className="py-2 px-4 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md" onClick={toggleMenu}>
              Hire Designers
            </Link>
            <Link to="/about" className="py-2 px-4 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md" onClick={toggleMenu}>
              About
            </Link>

            <div className="border-t border-gray-200 dark:border-gray-700 my-2"></div>

            {currentUser ? (
              <>
                <span className="px-4 text-sm text-gray-600 dark:text-gray-300">
                  Hello, {currentUser.displayName || currentUser.displayName}
                </span>
                <Link to="/profile" className="py-2 px-4 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md flex items-center gap-2" onClick={toggleMenu}>
                  <User className="h-4 w-4" />
                  Profile
                </Link>
                {currentUser?.email === 'admin@gmail.com' && (
                  <Link
                    to="/admin"
                    className="py-2 px-4 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                    onClick={toggleMenu}
                  >
                    Admin Dashboard
                  </Link>
                )}
                <button
                  onClick={async () => {
                    try {
                      await logout();
                      toast.success("Successfully logged out!");
                      toggleMenu();
                      navigate('/login');
                    } catch (error) {
                      console.error("Mobile logout failed:", error);
                      toast.error("Logout failed. Please try again.");
                    }
                  }}
                  className="py-2 px-4 text-left w-full hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md text-red-600"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="py-2 px-4 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md flex items-center gap-2" onClick={toggleMenu}>
                  <LogIn className="h-4 w-4" />
                  Login
                </Link>
                <Link to="/signup" className="py-2 px-4 bg-primary text-white rounded-md" onClick={toggleMenu}>
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
