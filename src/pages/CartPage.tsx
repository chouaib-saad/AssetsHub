import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useCartStore } from '../store/cartStore';
import { Trash2, Plus, Minus } from 'lucide-react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '@/firebase';
import '../styles/CartPage.css';

const CartPage: React.FC = () => {
    const { items, removeItem, updateQuantity, getTotal } = useCartStore();
    const [isDarkMode, setIsDarkMode] = useState(false);
    const [productImages, setProductImages] = useState<Record<string, string>>({});

    useEffect(() => {
        // Check if dark mode is enabled
        const checkDarkMode = () => {
            setIsDarkMode(document.documentElement.classList.contains('dark'));
        };

        // Initial check
        checkDarkMode();

        // Set up a mutation observer to detect theme changes
        const observer = new MutationObserver(checkDarkMode);
        observer.observe(document.documentElement, {
            attributes: true,
            attributeFilter: ['class']
        });

        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        const fetchImages = async () => {
            try {
                const productsCollection = collection(db, 'products');
                const snapshot = await getDocs(productsCollection);
                const images: Record<string, string> = {};

                snapshot.forEach((doc) => {
                    const data = doc.data();
                    const id = doc.id; // Extract the document ID
                    console.log('Fetched document:', { id, ...data }); // Log the fetched document with ID

                    if (id && data.image) {
                        images[id] = data.image;
                    } else {
                        console.warn('Missing id or image in document:', { id, ...data }); // Warn about missing properties
                    }
                });

                setProductImages(images);
            } catch (error) {
                console.error('Error fetching images from Firestore:', error); // Log any errors
            }
        };

        fetchImages();
    }, []);

    const handleCheckout = () => {
        // Implement PayPal checkout here
        console.log('Proceeding to checkout...');
    };

    const total = getTotal();

    return (
        <div className="cart-page">
            <div className="container mx-auto px-4 py-8">
                <h1 className="text-3xl font-bold mb-8 text-foreground">Shopping Cart</h1>

                {items.length === 0 ? (
                    <div className="text-center py-12">
                        <p className="text-muted-foreground mb-4">Your cart is empty</p>
                        <a href="/products" className="text-primary hover:underline">
                            Continue Shopping
                        </a>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        <div className="lg:col-span-2">
                            {items.map((item) => (
                                <motion.div
                                    key={item.product.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -20 }}
                                    className="bg-card text-card-foreground rounded-lg shadow-sm p-4 mb-4"
                                    style={isDarkMode ? {} : {backgroundColor: '#ffffff', color: '#1e293b'}}
                                >
                                    <div className="flex items-center gap-4">
                                        <img
                                            src={productImages[item.product.id] || '/placeholder.svg'}
                                            alt={item.product.description || 'Product Image'}
                                            className="w-24 h-24 object-cover rounded-md"
                                        />
                                        <div className="flex-1">
                                            <h3 className="font-semibold text-foreground">{item.product.description || 'No Description'}</h3>
                                            <p className="text-muted-foreground">
                                                ${item.product.price}
                                            </p>
                                            <div className="flex items-center gap-2 mt-2">
                                                <button
                                                    onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                                                    className="p-1 hover:bg-muted rounded text-foreground"
                                                    disabled={item.quantity <= 1}
                                                >
                                                    <Minus className="h-4 w-4" />
                                                </button>
                                                <span className="text-foreground">{item.quantity}</span>
                                                <button
                                                    onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                                                    className="p-1 hover:bg-muted rounded text-foreground"
                                                >
                                                    <Plus className="h-4 w-4" />
                                                </button>
                                            </div>
                                        </div>
                                        <button
                                            onClick={() => removeItem(item.product.id)}
                                            className="text-destructive hover:text-destructive/80"
                                        >
                                            <Trash2 className="h-5 w-5" />
                                        </button>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        <div
                            className="bg-card text-card-foreground rounded-lg shadow-sm p-6 h-fit"
                            style={isDarkMode ? {} : {backgroundColor: '#ffffff', color: '#1e293b'}}
                        >
                            <h2 className="text-xl font-semibold mb-4 text-foreground">Order Summary</h2>
                            <div className="space-y-2 mb-4">
                                <div className="flex justify-between text-foreground">
                                    <span>Subtotal</span>
                                    <span>${total.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between text-foreground">
                                    <span>Tax</span>
                                    <span>${(total * 0.1).toFixed(2)}</span>
                                </div>
                                <div className="border-t pt-2 mt-2">
                                    <div className="flex justify-between font-semibold text-foreground">
                                        <span>Total</span>
                                        <span>${(total * 1.1).toFixed(2)}</span>
                                    </div>
                                </div>
                            </div>
                            <button
                                onClick={handleCheckout}
                                className="w-full py-2 rounded-lg transition-colors"
                                style={{
                                    backgroundColor: isDarkMode ? '#ffffff' : '#000000',
                                    color: isDarkMode ? '#000000' : '#ffffff',
                                }}
                            >
                                Proceed to Checkout
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CartPage;
