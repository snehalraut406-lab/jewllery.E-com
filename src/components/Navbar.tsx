"use client";

import Link from 'next/link';
import { ShoppingCart, User, Menu, X, Search, Heart } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useCartStore } from '@/store/cartStore';
import { useWishlistStore } from '@/store/wishlistStore';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const totalItems = useCartStore(state => state.totalItems());
  const wishlistItems = useWishlistStore(state => state.items.length);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Collections', href: '/products' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Mobile menu button */}
          <div className="flex md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-800 hover:text-black">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Logo */}
          <div className="flex-shrink-0 flex items-center justify-center md:justify-start">
            <Link href="/" className="font-serif text-2xl tracking-widest text-black">
              LUXE<span className="font-light">AURA</span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 items-center">
            {navLinks.map((link) => (
              <Link key={link.name} href={link.href} className="text-sm tracking-wide text-gray-600 hover:text-black transition-colors uppercase">
                {link.name}
              </Link>
            ))}
          </div>

          {/* Icons */}
          <div className="flex items-center space-x-6">
            <button className="text-gray-600 hover:text-black transition-colors hidden sm:block">
              <Search size={20} />
            </button>
            <Link href="/login" className="text-gray-600 hover:text-black transition-colors">
              <User size={20} />
            </Link>
            <Link href="/wishlist" className="text-gray-600 hover:text-black transition-colors relative">
              <Heart size={20} />
              {wishlistItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-black text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                  {wishlistItems}
                </span>
              )}
            </Link>
            <Link href="/cart" className="text-gray-600 hover:text-black transition-colors relative">
              <ShoppingCart size={20} />
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-black text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pt-4 pb-2 absolute top-full left-0 w-full bg-white shadow-lg border-t border-gray-100">
            <div className="flex flex-col space-y-2 px-4">
              {navLinks.map((link) => (
                <Link 
                  key={link.name} 
                  href={link.href} 
                  className="block px-3 py-2 text-base font-medium text-gray-800 hover:bg-gray-50 rounded-md"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <div className="mt-4 px-3 py-2">
                <div className="relative border rounded-md px-3 py-2 flex items-center">
                   <Search size={18} className="text-gray-400 mr-2" />
                   <input type="text" placeholder="Search..." className="w-full outline-none text-sm" />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
