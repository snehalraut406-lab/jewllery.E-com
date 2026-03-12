"use client";

import ImageWithFallback from './ImageWithFallback';
import Link from 'next/link';
import { Product } from '@/lib/data';
import { formatPrice } from '@/lib/utils';
import { useWishlistStore } from '@/store/wishlistStore';
import { Heart } from 'lucide-react';

export default function ProductCard({ product }: { product: Product }) {
  const { addItem, removeItem, isInWishlist } = useWishlistStore();
  const isWished = isInWishlist(product.id);

  const toggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    if (isWished) {
      removeItem(product.id);
    } else {
      addItem(product);
    }
  };
  return (
    <div className="group flex flex-col">
      <Link href={`/products/${product.id}`} className="block relative aspect-square overflow-hidden bg-zinc-100 mb-4">
        <ImageWithFallback
          src={product.image}
          alt={product.name}
          fill
          className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-x-0 bottom-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-t from-black/50 to-transparent flex justify-center">
          <span className="text-white text-xs font-semibold tracking-widest uppercase inline-flex items-center">
            View Details
          </span>
        </div>
        <div className="absolute top-4 right-4 z-10">
          <button 
             onClick={toggleWishlist}
             className={`p-2 rounded-full backdrop-blur-md transition-colors ${isWished ? 'bg-black/80 text-white' : 'bg-white/50 text-black hover:bg-white'} shadow-sm`}
          >
             <Heart size={16} className={isWished ? 'fill-current' : ''} />
          </button>
        </div>
      </Link>
      <div className="flex flex-col space-y-1">
        <div className="text-xs text-zinc-500 uppercase tracking-wider">{product.category}</div>
        <Link href={`/products/${product.id}`} className="text-sm font-serif text-zinc-900 group-hover:text-zinc-600 transition-colors">
          {product.name}
        </Link>
        <div className="flex justify-between items-center mt-2">
           <span className="text-sm tracking-wide text-zinc-900">{formatPrice(product.price)}</span>
        </div>
      </div>
    </div>
  );
}
