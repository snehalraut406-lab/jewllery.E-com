import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function PlaceholderPage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="text-center">
        <h1 className="text-3xl font-serif text-zinc-900 mb-4">Coming Soon</h1>
        <p className="text-zinc-500 mb-8 max-w-sm">We are currently perfecting this section to provide you with the best Experience.</p>
        <Link 
          href="/" 
          className="inline-flex items-center space-x-2 bg-black text-white px-6 py-3 uppercase tracking-widest text-xs font-semibold hover:bg-zinc-800 transition-colors"
        >
          <ArrowLeft size={14} />
          <span>Return Home</span>
        </Link>
      </div>
    </div>
  );
}
