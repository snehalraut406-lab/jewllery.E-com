"use client";

import Image from 'next/image';
import Link from 'next/link';
import { useCartStore } from '@/store/cartStore';
import { formatPrice } from '@/lib/utils';
import { Trash2, Plus, Minus, ArrowRight } from 'lucide-react';

export default function CartPage() {
  const { items, removeItem, updateQuantity, totalPrice } = useCartStore();

  const handleQuantity = (id: string, currentQty: number, change: number) => {
    const newQty = Math.max(1, currentQty + change);
    updateQuantity(id, newQty);
  };

  return (
    <div className="min-h-[80vh] bg-transparent pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-serif tracking-wide text-zinc-900 mb-12 border-b border-zinc-100 pb-6">
          Your Shopping Bag
        </h1>

        {items.length === 0 ? (
          <div className="text-center py-20">
            <h2 className="text-xl font-serif text-zinc-600 mb-6">Your bag is empty</h2>
            <Link 
              href="/products"
              className="inline-block bg-black text-white px-8 py-4 uppercase tracking-widest text-sm hover:bg-zinc-800 transition-colors"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-24">
            
            {/* Cart Items */}
            <div className="flex-1">
              <div className="hidden md:grid grid-cols-12 gap-4 pb-4 border-b border-zinc-100 text-xs font-semibold tracking-widest uppercase text-zinc-500">
                <div className="col-span-6">Product</div>
                <div className="col-span-3 text-center">Quantity</div>
                <div className="col-span-2 text-right">Total</div>
                <div className="col-span-1"></div>
              </div>

              <div className="divide-y divide-zinc-100">
                {items.map((item) => (
                  <div key={item.id} className="py-8 flex flex-col md:grid md:grid-cols-12 md:items-center gap-6">
                    
                    {/* Image & Detail */}
                    <div className="col-span-6 flex space-x-6">
                      <div className="relative w-24 h-24 bg-zinc-50 flex-shrink-0">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="flex flex-col justify-center">
                        <Link href={`/products/${item.id}`} className="font-serif text-lg text-zinc-900 hover:text-zinc-600 mb-1">
                          {item.name}
                        </Link>
                        <span className="text-sm text-zinc-500">{formatPrice(item.price)}</span>
                      </div>
                    </div>

                    {/* Mobile Price & Quantity & Delete row */}
                    <div className="flex justify-between items-center md:hidden w-full">
                       <span className="text-sm font-medium">Total: {formatPrice(item.price * item.quantity)}</span>
                       <button 
                            onClick={() => removeItem(item.id)}
                            className="text-zinc-400 hover:text-red-500 transition-colors p-2"
                        >
                            <Trash2 size={18} />
                        </button>
                    </div>

                    {/* Quantity Selector */}
                    <div className="col-span-3 flex justify-center md:justify-center w-full md:w-auto">
                      <div className="flex items-center border border-zinc-200">
                        <button 
                          className="px-3 py-2 text-zinc-500 hover:text-black hover:bg-zinc-50"
                          onClick={() => handleQuantity(item.id, item.quantity, -1)}
                        >
                          <Minus size={14} />
                        </button>
                        <span className="w-10 text-center text-sm">{item.quantity}</span>
                        <button 
                          className="px-3 py-2 text-zinc-500 hover:text-black hover:bg-zinc-50"
                          onClick={() => handleQuantity(item.id, item.quantity, 1)}
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                    </div>

                    {/* Desktop Total */}
                    <div className="hidden md:block col-span-2 text-right font-medium text-zinc-900">
                      {formatPrice(item.price * item.quantity)}
                    </div>

                    {/* Desktop Delete */}
                    <div className="hidden md:flex col-span-1 justify-end">
                      <button 
                        onClick={() => removeItem(item.id)}
                        className="text-zinc-400 hover:text-red-500 transition-colors"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>

                  </div>
                ))}
              </div>
            </div>

            {/* Order Summary */}
            <div className="w-full lg:w-96">
              <div className="bg-zinc-50 p-8">
                <h2 className="text-lg font-serif mb-6">Order Summary</h2>
                
                <div className="space-y-4 text-sm mb-6 border-b border-zinc-200 pb-6">
                  <div className="flex justify-between">
                    <span className="text-zinc-600">Subtotal</span>
                    <span className="font-medium">{formatPrice(totalPrice())}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-600">Shipping</span>
                    <span className="text-green-600">Complimentary</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-600">Taxes</span>
                    <span className="text-zinc-400 text-xs">Calculated at checkout</span>
                  </div>
                </div>

                <div className="flex justify-between items-center mb-8">
                  <span className="text-base font-medium">Estimated Total</span>
                  <span className="text-xl font-serif">{formatPrice(totalPrice())}</span>
                </div>

                <Link
                  href="/checkout"
                  className="w-full flex justify-center items-center space-x-2 bg-black text-white py-4 uppercase tracking-widest text-sm font-medium hover:bg-zinc-800 transition-colors"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight size={16} />
                </Link>

                <div className="mt-6 text-center text-xs text-zinc-500">
                   Secure encrypted checkout
                </div>
              </div>
            </div>

          </div>
        )}
      </div>
    </div>
  );
}
