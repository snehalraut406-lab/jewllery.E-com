"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import { Package, User as UserIcon, LogOut, Settings } from 'lucide-react';
import { formatPrice } from '@/lib/utils';
import { motion } from 'framer-motion';

const MOCK_ORDERS = [
  { id: 'ORD-8B391A', date: '2026-03-01', status: 'Delivered', total: 1250 },
  { id: 'ORD-9C21X4', date: '2026-03-10', status: 'Processing', total: 3400 },
];

export default function DashboardPage() {
  const [user, setUser] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<'orders' | 'profile'>('orders');

  useEffect(() => {
    async function getUser() {
      // Trying to get user, if mock environment, it might be null
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user) {
        setUser(session.user);
      } else {
        // Mock user for demo purposes if no real supabase configured
        setUser({ email: 'jane.doe@example.com', id: 'usr_xyz123' });
      }
    }
    getUser();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    window.location.href = '/';
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-zinc-50 pt-24 pb-24">
        <div className="animate-pulse w-8 h-8 rounded-full bg-zinc-300"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-transparent pt-12 pb-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <header className="mb-12">
          <h1 className="text-3xl font-serif tracking-wide text-zinc-900 mb-2">My Account</h1>
          <p className="text-zinc-500">Welcome back, {user.email}</p>
        </header>

        <div className="flex flex-col md:flex-row gap-12">
          
          {/* Sidebar */}
          <div className="w-full md:w-64 flex-shrink-0">
            <div className="bg-white border border-zinc-100 p-6 shadow-sm sticky top-32">
              <nav className="space-y-4">
                <button 
                  onClick={() => setActiveTab('orders')}
                  className={`w-full flex items-center space-x-3 px-4 py-3 text-sm transition-colors ${activeTab === 'orders' ? 'bg-zinc-100 text-black font-medium' : 'text-zinc-500 hover:text-black hover:bg-zinc-50'}`}
                >
                  <Package size={18} />
                  <span>Orders</span>
                </button>
                <button 
                  onClick={() => setActiveTab('profile')}
                  className={`w-full flex items-center space-x-3 px-4 py-3 text-sm transition-colors ${activeTab === 'profile' ? 'bg-zinc-100 text-black font-medium' : 'text-zinc-500 hover:text-black hover:bg-zinc-50'}`}
                >
                  <UserIcon size={18} />
                  <span>Profile</span>
                </button>
                <button 
                  className="w-full flex items-center space-x-3 px-4 py-3 text-sm text-zinc-500 hover:text-black hover:bg-zinc-50 transition-colors"
                >
                  <Settings size={18} />
                  <span>Settings</span>
                </button>
                <div className="border-t border-zinc-100 my-4"></div>
                <button 
                  onClick={handleLogout}
                  className="w-full flex items-center space-x-3 px-4 py-3 text-sm text-red-500 hover:bg-red-50 transition-colors"
                >
                  <LogOut size={18} />
                  <span>Sign Out</span>
                </button>
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              {activeTab === 'orders' && (
                <div className="bg-white border border-zinc-100 p-8 shadow-sm">
                  <h2 className="text-xl font-serif tracking-wide text-zinc-900 mb-8 border-b border-zinc-100 pb-4">Order History</h2>
                  
                  {MOCK_ORDERS.length === 0 ? (
                    <div className="text-center py-12">
                      <p className="text-zinc-500 mb-4">You haven't placed any orders yet.</p>
                      <Link href="/products" className="text-sm font-medium border-b border-black pb-1 hover:text-zinc-600 transition-colors">Start Shopping</Link>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      {MOCK_ORDERS.map((order) => (
                        <div key={order.id} className="border border-zinc-200 p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:border-black transition-colors duration-300">
                          <div>
                            <div className="flex items-center space-x-4 mb-2">
                              <span className="font-semibold text-zinc-900">{order.id}</span>
                              <span className={`text-xs px-2 py-1 uppercase tracking-widest ${order.status === 'Delivered' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                                {order.status}
                              </span>
                            </div>
                            <div className="text-sm text-zinc-500 space-x-4">
                              <span>Date: {order.date}</span>
                              <span>Total: {formatPrice(order.total)}</span>
                            </div>
                          </div>
                          <button className="text-xs uppercase tracking-widest font-semibold border border-black px-4 py-2 hover:bg-black hover:text-white transition-colors">
                            View Details
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'profile' && (
                <div className="bg-white border border-zinc-100 p-8 shadow-sm">
                  <h2 className="text-xl font-serif tracking-wide text-zinc-900 mb-8 border-b border-zinc-100 pb-4">Profile Information</h2>
                  
                  <div className="space-y-6 max-w-lg">
                    <div>
                      <label className="block text-xs font-semibold tracking-wider uppercase text-zinc-500 mb-2">Email</label>
                      <div className="p-3 bg-zinc-50 border border-zinc-200 text-sm text-zinc-700">
                        {user.email}
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold tracking-wider uppercase text-zinc-500 mb-2">Password</label>
                      <div className="flex items-center justify-between p-3 bg-zinc-50 border border-zinc-200 text-sm">
                        <span className="text-zinc-500 tracking-widest">••••••••</span>
                        <button className="text-xs font-semibold uppercase hover:underline">Change</button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </div>

        </div>
      </div>
    </div>
  );
}
