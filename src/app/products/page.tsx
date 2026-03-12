"use client";

import { useState, useMemo, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { products, Product } from '@/lib/data';
import ProductCard from '@/components/ProductCard';
import { Filter } from 'lucide-react';

function ProductsContent() {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get('category');
  
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [sortOption, setSortOption] = useState<string>('featured');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  useEffect(() => {
    if (categoryParam) {
      setSelectedCategory(categoryParam);
    }
  }, [categoryParam]);

  const categories = ['All', 'Rings', 'Necklaces', 'Earrings', 'Bracelets'];

  const filteredAndSortedProducts = useMemo(() => {
    let result = products;

    if (selectedCategory !== 'All') {
      result = result.filter(p => p.category === selectedCategory);
    }

    switch (sortOption) {
      case 'price-low':
        result = [...result].sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result = [...result].sort((a, b) => b.price - a.price);
        break;
      case 'featured':
      default:
        // Featured keeps original array order mapping
        break;
    }

    return result;
  }, [selectedCategory, sortOption]);

  return (
    <div className="min-h-screen bg-transparent pb-24">
      {/* Page Header */}
      <div className="bg-zinc-50 py-16 px-4 sm:px-6 lg:px-8 border-b border-zinc-100">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl font-serif tracking-wide text-zinc-900 mb-4 cursor-default">
            {selectedCategory === 'All' ? 'The Collection' : `${selectedCategory}`}
          </h1>
          <p className="text-zinc-500 max-w-xl mx-auto">
            Explore our ethically sourced and artfully crafted pieces, designed to stand the test of time.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 pb-8 border-b border-zinc-100 space-y-4 md:space-y-0">
          
          {/* Mobile Filter Toggle */}
          <button 
            className="md:hidden flex items-center space-x-2 text-sm font-semibold tracking-wider uppercase text-zinc-900"
            onClick={() => setIsFilterOpen(!isFilterOpen)}
          >
            <Filter size={16} />
            <span>Filters</span>
          </button>

          {/* Desktop Categories */}
          <div className="hidden md:flex space-x-8 overflow-x-auto pb-2 md:pb-0 w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`text-sm tracking-widest uppercase whitespace-nowrap transition-colors ${
                  selectedCategory === cat 
                    ? 'text-zinc-900 font-semibold border-b-2 border-black pb-1' 
                    : 'text-zinc-500 hover:text-black pb-1'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Sorting */}
          <div className="flex items-center space-x-4 w-full md:w-auto justify-between md:justify-end">
             <span className="text-xs tracking-wider uppercase text-zinc-500 hidden sm:block">{filteredAndSortedProducts.length} Products</span>
             <select
                value={sortOption}
                onChange={(e) => setSortOption(e.target.value)}
                className="text-sm border border-zinc-200 py-2 px-4 focus:outline-none focus:ring-1 focus:ring-black bg-white uppercase tracking-wider text-xs font-semibold text-zinc-700"
             >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
             </select>
          </div>
        </div>

        {/* Mobile Filters Expanded */}
        {isFilterOpen && (
          <div className="md:hidden mb-8 grid grid-cols-2 gap-4">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setSelectedCategory(cat);
                  setIsFilterOpen(false);
                }}
                className={`text-xs py-3 border tracking-widest uppercase transition-colors ${
                  selectedCategory === cat 
                    ? 'border-black bg-black text-white' 
                    : 'border-zinc-200 text-zinc-600 bg-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        {/* Product Grid */}
        {filteredAndSortedProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
            {filteredAndSortedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-32">
            <h3 className="text-2xl font-serif text-zinc-900 mb-4">No pieces found</h3>
            <p className="text-zinc-500">Try selecting a different category or clearing filters.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading collection...</div>}>
      <ProductsContent />
    </Suspense>
  );
}
