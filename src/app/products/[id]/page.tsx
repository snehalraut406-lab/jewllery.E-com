"use client";

import { useState, use } from 'react';
import ImageWithFallback from '@/components/ImageWithFallback';
import Link from 'next/link';
import { products } from '@/lib/data';
import { formatPrice } from '@/lib/utils';
import { notFound } from 'next/navigation';
import { useCartStore } from '@/store/cartStore';
import { useWishlistStore } from '@/store/wishlistStore';
import Product3DViewer from '@/components/Product3DViewer';
import { ArrowLeft, Plus, Minus, ShoppingBag, Eye, Image as ImageIcon, Heart } from 'lucide-react';

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const product = products.find(p => p.id === id);
  const [viewMode, setViewMode] = useState<'image' | '3d'>('image');
  const [quantity, setQuantity] = useState(1);
  const addItem = useCartStore(state => state.addItem);
  const { addItem: addWishlist, removeItem: removeWishlist, isInWishlist } = useWishlistStore();
  const [isAdded, setIsAdded] = useState(false);
  const isWished = product ? isInWishlist(product.id) : false;

  if (!product) {
    return notFound();
  }

  const handleAddToCart = () => {
    addItem({ ...product, quantity });
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  const toggleWishlist = () => {
    if (!product) return;
    if (isWished) {
      removeWishlist(product.id);
    } else {
      addWishlist(product);
    }
  };

  return (
    <div className="min-h-screen bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-24">
        
        <Link href="/products" className="inline-flex items-center space-x-2 text-sm text-zinc-500 hover:text-black transition-colors mb-12 uppercase tracking-widest font-medium">
          <ArrowLeft size={16} />
          <span>Back to Collection</span>
        </Link>

        <div className="flex flex-col md:flex-row md:space-x-16 lg:space-x-24">
          
          {/* Left Column - Visuals */}
          <div className="w-full md:w-1/2 flex flex-col space-y-6">
            <div className="relative aspect-square w-full bg-zinc-50 overflow-hidden">
              {viewMode === 'image' ? (
                <ImageWithFallback
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover object-center"
                  priority
                />
              ) : (
                <Product3DViewer type={product.category} />
              )}
            </div>

            {/* View Toggles */}
            <div className="flex justify-center space-x-6">
              <button 
                onClick={() => setViewMode('image')}
                className={`flex items-center space-x-2 text-xs uppercase tracking-widest pb-1 border-b-2 transition-colors ${viewMode === 'image' ? 'border-black text-black' : 'border-transparent text-zinc-400 hover:text-zinc-600'}`}
              >
                <ImageIcon size={16} />
                <span>Gallery</span>
              </button>
              <button 
                onClick={() => setViewMode('3d')}
                className={`flex items-center space-x-2 text-xs uppercase tracking-widest pb-1 border-b-2 transition-colors ${viewMode === '3d' ? 'border-black text-black' : 'border-transparent text-zinc-400 hover:text-zinc-600'}`}
              >
                <Eye size={16} />
                <span>3D Preview</span>
              </button>
            </div>
          </div>

          {/* Right Column - Details */}
          <div className="w-full md:w-1/2 flex flex-col mt-12 md:mt-0">
            <div className="text-sm font-semibold tracking-widest uppercase text-zinc-500 mb-4">
              {product.category}
            </div>
            
            <h1 className="text-4xl md:text-5xl font-serif text-zinc-900 mb-6 leading-tight">
              {product.name}
            </h1>
            
            <div className="text-2xl font-light text-zinc-900 mb-8">
              {formatPrice(product.price)}
            </div>

            <div className="w-16 h-px bg-zinc-200 mb-8" />

            <div className="prose prose-sm text-zinc-600 mb-10 leading-relaxed font-light">
               {product.description}
            </div>

            <div className="mb-10">
               <h3 className="text-xs font-semibold tracking-widest uppercase text-zinc-900 mb-4 border-b border-zinc-100 pb-2">Material</h3>
               <p className="text-sm text-zinc-600">{product.material}</p>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 mt-auto">
              {/* Quantity */}
              <div className="flex items-center border border-zinc-200">
                <button 
                  className="px-4 py-4 text-zinc-500 hover:text-black hover:bg-zinc-50 transition-colors"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                >
                  <Minus size={16} />
                </button>
                <span className="px-6 text-sm font-medium w-12 text-center">{quantity}</span>
                <button 
                  className="px-4 py-4 text-zinc-500 hover:text-black hover:bg-zinc-50 transition-colors"
                  onClick={() => setQuantity(quantity + 1)}
                >
                  <Plus size={16} />
                </button>
              </div>

              {/* Add to Cart */}
              <button 
                onClick={handleAddToCart}
                disabled={isAdded}
                className={`flex-1 flex justify-center items-center space-x-3 py-4 uppercase tracking-widest text-sm font-medium transition-all duration-300 ${isAdded ? 'bg-green-600 text-white' : 'bg-black text-white hover:bg-zinc-800'}`}
              >
                {isAdded ? (
                  <span>Added to Cart</span>
                ) : (
                  <>
                    <span>Add to Cart</span>
                    <ShoppingBag size={16} />
                  </>
                )}
              </button>
              
              {/* Add to Wishlist */}
              <button 
                onClick={toggleWishlist}
                className={`flex justify-center items-center px-6 py-4 border border-zinc-200 transition-colors ${isWished ? 'bg-black text-white border-black' : 'bg-white text-zinc-500 hover:text-black hover:border-black'}`}
                aria-label="Toggle Wishlist"
              >
                <Heart size={20} className={isWished ? 'fill-current' : ''} />
              </button>
            </div>

             {/* Policies */}
            <div className="mt-12 pt-8 border-t border-zinc-100 grid grid-cols-2 gap-4 text-xs tracking-wider uppercase text-zinc-500">
               <div>Free Shipping Worldwide</div>
               <div>Lifetime Warranty</div>
               <div>Ethically Sourced</div>
               <div>Free Returns within 30 Days</div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
