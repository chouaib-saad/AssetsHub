import { Link } from 'react-router-dom';
import {
    Facebook,
    Twitter,
    Instagram,
    Linkedin,
    Mail,
    Phone,
    MapPin
} from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-gray-300 pt-12 pb-8 mt-20">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {/* Company Info */}
                    <div>
                        <div className="flex items-center gap-2 mb-4">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold text-lg">
                                AH
                            </div>
                            <span className="text-xl font-bold text-white">AssetHub</span>
                        </div>
                        <p className="mb-4 text-sm">
                            The premier marketplace for digital design assets and professional design services.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="hover:text-primary transition-colors">
                                <Facebook size={18} />
                            </a>
                            <a href="#" className="hover:text-primary transition-colors">
                                <Twitter size={18} />
                            </a>
                            <a href="#" className="hover:text-primary transition-colors">
                                <Instagram size={18} />
                            </a>
                            <a href="#" className="hover:text-primary transition-colors">
                                <Linkedin size={18} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-white font-bold mb-4">Quick Links</h4>
                        <ul className="space-y-2">
                            <li>
                                <Link to="/products" className="hover:text-primary transition-colors text-sm">
                                    Browse Products
                                </Link>
                            </li>
                            <li>
                                <Link to="/services" className="hover:text-primary transition-colors text-sm">
                                    Hire Designers
                                </Link>
                            </li>
                            <li>
                                <Link to="/join-as-designer" className="hover:text-primary transition-colors text-sm">
                                    Become a Designer
                                </Link>
                            </li>
                            <li>
                                <Link to="/about" className="hover:text-primary transition-colors text-sm">
                                    About Us
                                </Link>
                            </li>
                            <li>
                                <Link to="/faq" className="hover:text-primary transition-colors text-sm">
                                    FAQ
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Categories */}
                    <div>
                        <h4 className="text-white font-bold mb-4">Categories</h4>
                        <ul className="space-y-2">
                            <li>
                                <Link to="/products?category=mockups" className="hover:text-primary transition-colors text-sm">
                                    Mockups
                                </Link>
                            </li>
                            <li>
                                <Link to="/products?category=ui-kits" className="hover:text-primary transition-colors text-sm">
                                    UI Kits
                                </Link>
                            </li>
                            <li>
                                <Link to="/products?category=illustrations" className="hover:text-primary transition-colors text-sm">
                                    Illustrations
                                </Link>
                            </li>
                            <li>
                                <Link to="/products?category=fonts" className="hover:text-primary transition-colors text-sm">
                                    Fonts
                                </Link>
                            </li>
                            <li>
                                <Link to="/products?category=3d-assets" className="hover:text-primary transition-colors text-sm">
                                    3D Assets
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-white font-bold mb-4">Contact Us</h4>
                        <ul className="space-y-3">
                            <li className="flex items-center gap-3 text-sm">
                                <MapPin size={16} />
                                <span>123 Design Street, Tunis, Tunisia</span>
                            </li>
                            <li className="flex items-center gap-3 text-sm">
                                <Phone size={16} />
                                <span>+216 71 234 567</span>
                            </li>
                            <li className="flex items-center gap-3 text-sm">
                                <Mail size={16} />
                                <span>info@assethub.com</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t border-gray-800 text-center">
                    <p>© {new Date().getFullYear()} AssetHub. All rights reserved.</p>
                    <div className="mt-2 space-x-4">
                        <Link to="/privacy-policy" className="hover:text-primary transition-colors">
                            Privacy Policy
                        </Link>
                        <Link to="/terms-of-service" className="hover:text-primary transition-colors">
                            Terms of Service
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer; 