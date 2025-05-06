import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import ChatBot from '../components/ChatBot';
import LaptopMockup from '@/components/LaptopMockup';
import {
  getProductById,
  getDesignerById,
  getProductsByCategory
} from '@/data/data';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useCartStore } from '@/store/cartStore';
import { toast } from 'sonner';
import { useAuth } from '@/contexts/AuthContext';
import {
  ShoppingCart,
  Heart,
  Share2,
  Eye,
  CheckCircle2,
  Calendar,
  Star,
  Upload
} from 'lucide-react';
import ProductCard from '@/components/ProductCard';

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const product = getProductById(id || '');
  const designer = product ? getDesignerById(product.designerId) : undefined;
  const { addItem, removeItem } = useCartStore();
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isInCart, setIsInCart] = useState(false);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [selectedMockupType, setSelectedMockupType] = useState<'book' | 't-shirt' | 'pc' | 'tablet'>('pc');

  // Related products
  const relatedProducts = product
    ? getProductsByCategory(product.category).filter(p => p.id !== product.id).slice(0, 4)
    : [];

  // Check if product is in cart
  useEffect(() => {
    if (!product) return;

    const existingCartJson = localStorage.getItem('cart');
    const existingCart = existingCartJson ? JSON.parse(existingCartJson) : [];

    const productInCart = existingCart.some((item: any) =>
      item.productId === product.id
    );

    setIsInCart(productInCart);
  }, [product]);

  const handleAddToCart = () => {
    if (!product) return;

    if (!currentUser) {
      toast.error("Please login to add items to your cart");
      navigate('/login');
      return;
    }

    if (!isInCart) {
      addItem(product);
      setIsInCart(true);
      toast.success(`${product.title} has been added to your cart.`, {
        action: {
          label: 'Undo',
          onClick: () => {
            removeItem(product.id);
            setIsInCart(false);
            toast.success(`${product.title} has been removed from your cart.`);
          },
        },
      });
    } else {
      toast.error(`${product.title} is already in your cart.`);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      setUploadedImage(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  // If product not found
  if (!product || !designer) {
    return (
      <div className="min-h-screen flex flex-col">
        <div className="container mx-auto px-4 pt-24 pb-12 text-center">
          <h1 className="text-3xl font-bold mb-4">Product Not Found</h1>
          <p className="mb-8">The product you are looking for doesn't exist or has been removed.</p>
          <Link to="/products">
            <Button>Back to Products</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <main className="container mx-auto px-4 pt-24 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <div>
            <div className="bg-gray-100 rounded-xl overflow-hidden aspect-[4/3] mb-4">
              <img
                src={product.images[currentImageIndex]}
                alt={product.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="grid grid-cols-4 gap-3">
              {product.images.map((image, index) => (
                <div
                  key={index}
                  className={`bg-gray-100 rounded-lg overflow-hidden cursor-pointer border-2 ${currentImageIndex === index ? 'border-primary' : 'border-transparent'
                    }`}
                  onClick={() => setCurrentImageIndex(index)}
                >
                  <img
                    src={image}
                    alt={`Preview ${index + 1}`}
                    className="w-full h-full object-cover aspect-square"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div>
            <div className="mb-2 flex flex-wrap gap-2">
              <Badge variant="outline" className="capitalize">
                {product.category}
              </Badge>
              {product.isNew && (
                <Badge className="bg-green-500 hover:bg-green-600">
                  New
                </Badge>
              )}
            </div>

            <h1 className="text-3xl font-bold mb-3">{product.title}</h1>

            <div className="flex items-center gap-4 mb-6">
              <div className="text-2xl font-bold">{product.price.toFixed(2)} TND</div>
              <div className="flex items-center">
                <div className="flex">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className="h-4 w-4 text-yellow-400 fill-yellow-400"
                    />
                  ))}
                </div>
                <span className="text-sm ml-1">(24 reviews)</span>
              </div>
            </div>

            <p className="text-gray-700 mb-8">
              {product.description}
            </p>

            {/* Designer */}
            <div className="flex items-center gap-4 mb-8 p-4 border border-gray-200 rounded-lg">
              <Avatar className="h-12 w-12">
                <AvatarImage src={designer.profilePicture} alt={designer.name} />
                <AvatarFallback>{designer.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-medium">Created by {designer.name}</p>
                <div className="flex items-center text-sm text-gray-500 gap-4 mt-1">
                  <span className="flex items-center gap-1">
                    <Star className="h-3 w-3 text-yellow-400 fill-yellow-400" />
                    {designer.rating.toFixed(1)}
                  </span>
                  <Link to={`/designers/${designer.id}`} className="text-primary hover:underline">
                    View Profile
                  </Link>
                </div>
              </div>
            </div>

            {/* Tags */}
            <div className="mb-8">
              <p className="text-gray-500 mb-2">Tags:</p>
              <div className="flex flex-wrap gap-2">
                {product.tags.map(tag => (
                  <Badge key={tag} variant="secondary" className="capitalize">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Button
                size="lg"
                className="flex-1 gap-2"
                onClick={handleAddToCart}
                disabled={isInCart}
              >
                {isInCart ? (
                  <>
                    <CheckCircle2 className="h-5 w-5" />
                    Added to Cart
                  </>
                ) : (
                  <>
                    <ShoppingCart className="h-5 w-5" />
                    Add to Cart
                  </>
                )}
              </Button>
              <Button variant="outline" size="icon">
                <Heart className="h-5 w-5" />
              </Button>
              <Button variant="outline" size="icon">
                <Share2 className="h-5 w-5" />
              </Button>
            </div>

            {/* Product Info */}
            <div className="space-y-3 text-sm mb-8">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-gray-400" />
                <span>Published: {new Date(product.createdAt).toLocaleDateString()}</span>
              </div>
              <div className="flex items-center gap-2">
                <Eye className="h-4 w-4 text-gray-400" />
                <span>2,451 views</span>
              </div>
            </div>
          </div>
        </div>

        {/* Product Tabs */}
        <div className="mt-16">
          <Tabs defaultValue="details">
            <TabsList className="mb-8">
              <TabsTrigger value="details">Details</TabsTrigger>
              <TabsTrigger value="preview">Style-to-Mockup</TabsTrigger>
              <TabsTrigger value="reviews">Reviews</TabsTrigger>
            </TabsList>

            <TabsContent value="details" className="bg-white p-6 rounded-lg shadow-sm">
              <h2 className="text-xl font-bold mb-4">Product Details</h2>
              <p className="text-gray-700 mb-6">
                {product.description}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-bold mb-2">Features</h3>
                  <ul className="list-disc pl-5 space-y-1 text-gray-700">
                    <li>High-resolution assets</li>
                    <li>Compatible with all major design software</li>
                    <li>Commercial license included</li>
                    <li>Free updates</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-bold mb-2">Files Included</h3>
                  <ul className="list-disc pl-5 space-y-1 text-gray-700">
                    <li>Source files</li>
                    <li>Documentation</li>
                    <li>Ready to use templates</li>
                  </ul>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="preview" className="bg-white p-6 rounded-lg shadow-sm">
              <h2 className="text-xl font-bold mb-4">Style-to-Mockup Preview</h2>
              <p className="text-gray-700 mb-6">
                Upload your design to see how it would look on different mockups.
              </p>

              <div className="mb-6">
                <label className="block text-sm font-medium mb-2">Upload Your Design</label>
                <div className="flex items-center gap-4">
                  <Button variant="outline" size="sm" className="gap-2" onClick={() => document.getElementById('design-upload')?.click()}>
                    <Upload className="h-4 w-4" />
                    Upload Image
                  </Button>
                  <input
                    id="design-upload"
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleImageUpload}
                  />
                  {uploadedImage && <span className="text-green-600 text-sm">Image uploaded!</span>}
                </div>
              </div>

              <div className="mockup-preview-container">
                <div className="mockup-type-selector">
                  <button
                    className={`mockup-type-option ${selectedMockupType === 'pc' ? 'active' : ''}`}
                    onClick={() => setSelectedMockupType('pc')}
                  >
                    PC Screen
                  </button>
                  <button
                    className={`mockup-type-option ${selectedMockupType === 'tablet' ? 'active' : ''}`}
                    onClick={() => setSelectedMockupType('tablet')}
                  >
                    Tablet
                  </button>
                  <button
                    className={`mockup-type-option ${selectedMockupType === 'book' ? 'active' : ''}`}
                    onClick={() => setSelectedMockupType('book')}
                  >
                    Book
                  </button>
                  <button
                    className={`mockup-type-option ${selectedMockupType === 't-shirt' ? 'active' : ''}`}
                    onClick={() => setSelectedMockupType('t-shirt')}
                  >
                    T-Shirt
                  </button>
                </div>

                <div className="flex justify-center">
                  <LaptopMockup
                    imageUrl={uploadedImage || undefined}
                    text={uploadedImage ? undefined : "Upload an image to preview"}
                  />
                </div>

                {uploadedImage && (
                  <div className="mt-6 text-center">
                    <Button>
                      Download Preview
                    </Button>
                  </div>
                )}
              </div>
            </TabsContent>

            <TabsContent value="reviews" className="bg-white p-6 rounded-lg shadow-sm">
              <h2 className="text-xl font-bold mb-4">Customer Reviews</h2>

              <div className="space-y-6">
                {/* Example Reviews */}
                <div className="border-b border-gray-200 pb-6">
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarImage src="https://images.unsplash.com/photo-1599566150163-29194dcaad36" />
                        <AvatarFallback>JD</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium">John Doe</p>
                        <div className="flex">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              className="h-3 w-3 text-yellow-400 fill-yellow-400"
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                    <span className="text-sm text-gray-500">2 weeks ago</span>
                  </div>
                  <p className="text-gray-700">
                    Excellent quality assets! The mockups are perfect for my client presentations.
                    Very professional and easy to use.
                  </p>
                </div>

                <div className="border-b border-gray-200 pb-6">
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarImage src="https://images.unsplash.com/photo-1494790108377-be9c29b29330" />
                        <AvatarFallback>AS</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium">Anna Smith</p>
                        <div className="flex">
                          {[1, 2, 3, 4].map((star) => (
                            <Star
                              key={star}
                              className="h-3 w-3 text-yellow-400 fill-yellow-400"
                            />
                          ))}
                          {[5].map((star) => (
                            <Star
                              key={star}
                              className="h-3 w-3 text-gray-300"
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                    <span className="text-sm text-gray-500">1 month ago</span>
                  </div>
                  <p className="text-gray-700">
                    Very good product, exactly what I needed for my project. Would definitely buy again.
                  </p>
                </div>
              </div>

              <div className="mt-8">
                <Button variant="outline">
                  Write a Review
                </Button>
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* Related Products */}
        <section className="mt-16">
          <h2 className="text-2xl font-bold mb-6">Related Products</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      </main>

      <ChatBot />
    </div>
  );
};

export default ProductDetail;
