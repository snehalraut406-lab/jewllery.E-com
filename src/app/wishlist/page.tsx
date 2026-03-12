"use client";

import Image from 'next/image';
import Link from 'next/link';
import { useWishlistStore } from '@/store/wishlistStore';
import { useCartStore } from '@/store/cartStore';
import { Trash2, ShoppingBag } from 'lucide-react';
import { formatPrice } from '@/lib/utils';
import { Product } from '@/lib/data';

export default function WishlistPage() {
  const { items, removeItem } = useWishlistStore();
  const addItemToCart = useCartStore(state => state.addItem);

  const handleMoveToCart = (product: Product) => {
    addItemToCart({ ...product, quantity: 1 });
    removeItem(product.id);
  };

  return (
    <div className="min-h-[80vh] bg-transparent pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-serif tracking-wide text-zinc-900 mb-12 border-b border-zinc-100 pb-6">
          Your Wishlist
        </h1>

        {items.length === 0 ? (
          <div className="text-center py-20">
            <h2 className="text-xl font-serif text-zinc-600 mb-6">Your wishlist is empty</h2>
            <Link 
              href="/products"
              className="inline-block bg-black text-white px-8 py-4 uppercase tracking-widest text-sm hover:bg-zinc-800 transition-colors"
            >
              Discover Pieces
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {items.map((item) => (
              <div key={item.id} className="group flex flex-col pt-4">
                <Link href={`/products/${item.id}`} className="block relative aspect-square overflow-hidden bg-zinc-100 mb-4">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                </Link>
                <div className="flex flex-col flex-1">
                  <div className="text-xs text-zinc-500 uppercase tracking-wider mb-1">{item.category}</div>
                  <Link href={`/products/${item.id}`} className="text-sm font-serif text-zinc-900 hover:text-zinc-600 transition-colors mb-2">
                    {item.name}
                  </Link>
                  <div className="text-sm tracking-wide text-zinc-900 mb-4">{formatPrice(item.price)}</div>
                  
                  <div className="mt-auto flex gap-2">
                     <button 
                        onClick={() => handleMoveToCart(item)}
                        className="flex-1 flex justify-center items-center space-x-2 bg-black text-white py-2 uppercase tracking-widest text-xs hover:bg-zinc-800 transition-colors"
                     >
                        <ShoppingBag size={14} />
                        <span>Move to Cart</span>
                     </button>
                     <button 
                        onClick={() => removeItem(item.id)}
                        className="p-2 border border-zinc-200 text-zinc-500 hover:text-red-500 hover:border-red-200 transition-colors"
                     >
                        <Trash2 size={16} />
                     </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
