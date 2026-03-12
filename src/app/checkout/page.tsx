"use client";

import { useState, useEffect } from 'react';
import { useCartStore } from '@/store/cartStore';
import { useRouter } from 'next/navigation';
import Script from 'next/script';
import { Lock, ShieldCheck } from 'lucide-react';
import { formatPrice } from '@/lib/utils';

export default function CheckoutPage() {
  const { items, totalPrice, clearCart } = useCartStore();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (items.length === 0 && !success) {
      router.push('/cart');
    }
  }, [items, router, success]);

  const handlePayment = async () => {
    setLoading(true);

    try {
      const res = await fetch('/api/razorpay', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: totalPrice() }),
      });

      const orderData = await res.json();

      if (orderData.mockModus) {
          // Simulate a successful payment without the Razorpay script
          setTimeout(() => {
             setSuccess(true);
             clearCart();
             setLoading(false);
          }, 1500);
          return;
      }

      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || 'dummy_key', // Needs public key
        amount: orderData.amount,
        currency: orderData.currency,
        name: "LuxeAura",
        description: "Exquisite Jewelry Purchase",
        image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=200&auto=format&fit=crop",
        order_id: orderData.id,
        handler: function (response: any) {
          // alert(`Payment Successful: ${response.razorpay_payment_id}`);
          setSuccess(true);
          clearCart();
          setLoading(false);
        },
        prefill: {
          name: "Jane Doe",
          email: "jane.doe@example.com",
          contact: "+19999999999"
        },
        theme: {
          color: "#000000"
        }
      };

      const paymentObject = new (window as any).Razorpay(options);
      paymentObject.open();

      paymentObject.on('payment.failed', function (response: any) {
         alert(`Payment Failed: ${response.error.description}`);
         setLoading(false);
      });

    } catch (error) {
      console.error(error);
      alert('Issue initiating payment.');
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center px-4 bg-transparent text-center">
         <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center mb-8">
            <ShieldCheck size={48} className="text-green-600" />
         </div>
         <h1 className="text-4xl font-serif text-zinc-900 mb-4">Payment Successful</h1>
         <p className="text-zinc-500 mb-10 max-w-md">
            Thank you for your purchase. Your exquisite jewelry is being prepared with the utmost care. You will receive an email confirmation shortly.
         </p>
         <button 
           onClick={() => router.push('/dashboard')}
           className="bg-black text-white px-8 py-4 uppercase tracking-widest text-sm hover:bg-zinc-800 transition-colors"
         >
           View Order in Dashboard
         </button>
      </div>
    );
  }

  if (items.length === 0) return null;

  return (
    <>
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="lazyOnload" />
      
      <div className="min-h-screen bg-zinc-50 pt-12 pb-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex items-center space-x-2 text-zinc-900 mb-12 border-b border-zinc-200 pb-6">
            <Lock size={20} />
            <h1 className="text-2xl font-serif tracking-wide">Secure Checkout</h1>
          </div>

          <div className="bg-white p-8 shadow-sm">
            <h2 className="text-lg font-semibold uppercase tracking-widest text-zinc-900 mb-6 border-b border-zinc-100 pb-4">Order Review</h2>
            
            <div className="space-y-4 mb-8">
              {items.map((item) => (
                <div key={item.id} className="flex justify-between items-center text-sm">
                  <span className="text-zinc-600 w-2/3 truncate">{item.quantity} x {item.name}</span>
                  <span className="font-medium text-zinc-900">{formatPrice(item.price * item.quantity)}</span>
                </div>
              ))}
            </div>

            <div className="border-t border-zinc-200 pt-6 mb-8 text-sm space-y-4">
              <div className="flex justify-between">
                <span className="text-zinc-600">Subtotal</span>
                <span className="font-medium">{formatPrice(totalPrice())}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-600">Shipping</span>
                <span className="text-green-600">Complimentary</span>
              </div>
            </div>

            <div className="flex justify-between items-end mb-10 pb-6 border-b border-zinc-100">
               <span className="text-base font-semibold text-zinc-900">Total to Pay</span>
               <span className="text-3xl font-serif text-zinc-900">{formatPrice(totalPrice())}</span>
            </div>

            <button 
              onClick={handlePayment}
              disabled={loading}
              className="w-full flex justify-center items-center space-x-2 bg-black text-white py-5 uppercase tracking-widest text-sm font-medium hover:bg-zinc-800 transition-colors disabled:opacity-70"
            >
              <Lock size={16} />
              <span>{loading ? 'Processing Securely...' : 'Pay Now'}</span>
            </button>
            <p className="text-center text-xs text-zinc-400 mt-4">
              Payments are processed securely via encrypted connections.
            </p>
          </div>

        </div>
      </div>
    </>
  );
}
