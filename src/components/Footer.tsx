import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-zinc-950 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="font-serif text-2xl tracking-widest text-white mb-6 inline-block">
              LUXE<span className="font-light text-zinc-400">AURA</span>
            </Link>
            <p className="text-zinc-400 text-sm leading-relaxed mb-6">
              Exquisite jewelry crafted for the modern individual. Elevate your aura with our timeless collections of ethically sourced diamonds and precious metals.
            </p>
          </div>
          
          <div>
            <h4 className="text-sm font-semibold tracking-wider uppercase mb-6">Shop</h4>
            <ul className="space-y-4 text-sm text-zinc-400">
              <li><Link href="/products?category=Rings" className="hover:text-white transition-colors">Rings</Link></li>
              <li><Link href="/products?category=Necklaces" className="hover:text-white transition-colors">Necklaces</Link></li>
              <li><Link href="/products?category=Earrings" className="hover:text-white transition-colors">Earrings</Link></li>
              <li><Link href="/products?category=Bracelets" className="hover:text-white transition-colors">Bracelets</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold tracking-wider uppercase mb-6">Company</h4>
            <ul className="space-y-4 text-sm text-zinc-400">
              <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/sustainability" className="hover:text-white transition-colors">Sustainability</Link></li>
              <li><Link href="/careers" className="hover:text-white transition-colors">Careers</Link></li>
              <li><Link href="/journal" className="hover:text-white transition-colors">Journal</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold tracking-wider uppercase mb-6">Support</h4>
            <ul className="space-y-4 text-sm text-zinc-400">
              <li><Link href="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
              <li><Link href="/faq" className="hover:text-white transition-colors">FAQ</Link></li>
              <li><Link href="/shipping" className="hover:text-white transition-colors">Shipping & Returns</Link></li>
              <li><Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-zinc-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-zinc-500">
          <p>&copy; {new Date().getFullYear()} LuxeAura. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
             <a href="#" className="hover:text-white transition-colors">Instagram</a>
             <a href="#" className="hover:text-white transition-colors">Pinterest</a>
             <a href="#" className="hover:text-white transition-colors">Twitter</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
