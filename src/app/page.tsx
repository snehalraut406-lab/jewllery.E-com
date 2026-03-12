import ImageWithFallback from "@/components/ImageWithFallback";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[85vh] w-full flex items-center justify-center overflow-hidden">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=2000&auto=format&fit=crop"
          alt="Elegant Jewelry Hero"
          fill
          className="object-cover object-top brightness-[0.85]"
          priority
        />
        <div className="relative z-10 text-center text-white px-4 max-w-4xl pt-20">
          <h1 className="text-5xl md:text-7xl font-serif tracking-wide mb-6 opacity-0 animate-fade-in-up" style={{ animationFillMode: 'forwards', animationDelay: '0.2s', animationDuration: '1s', animationName: 'fade-in-up' }}>
            Elevate Your Essence
          </h1>
          <p className="text-lg md:text-xl font-light tracking-wide mb-10 max-w-2xl mx-auto opacity-0" style={{ animationFillMode: 'forwards', animationDelay: '0.5s', animationDuration: '1s', animationName: 'fade-in-up' }}>
            Discover our latest collection of artisan-crafted pieces designed to capture light and imagination.
          </p>
          <div className="opacity-0" style={{ animationFillMode: 'forwards', animationDelay: '0.8s', animationDuration: '1s', animationName: 'fade-in-up' }}>
            <Link 
              href="/products" 
              className="inline-flex items-center space-x-2 bg-white text-black px-8 py-4 uppercase tracking-widest text-sm font-medium hover:bg-zinc-200 transition-colors duration-300"
            >
              <span>Explore Collection</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-24 bg-transparent px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-serif tracking-wide text-zinc-900 mb-4">Curated by Category</h2>
          <div className="w-16 h-px bg-zinc-300 mx-auto"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              name: "Rings",
              image: "/assets/images/category-rings.png",
              desc: "Symbolize eternity"
            },
            {
              name: "Necklaces",
              image: "/assets/images/category-necklaces.png",
              desc: "Graceful adornments"
            },
            {
              name: "Earrings",
              image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=800&auto=format&fit=crop",
              desc: "Captivating pairs"
            }
          ].map((category) => (
            <Link key={category.name} href={`/products?category=${category.name}`} className="group relative h-[400px] overflow-hidden block">
              <ImageWithFallback
                src={category.image}
                alt={category.name}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-500" />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                <h3 className="text-2xl font-serif tracking-widest mb-2">{category.name}</h3>
                <p className="font-light tracking-wide text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0">
                  {category.desc}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products Mini Section */}
      <section className="py-24 bg-white shadow-sm border-y border-zinc-100 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl font-serif tracking-wide text-zinc-900 mb-8">New Arrivals</h2>
          <p className="text-zinc-500 max-w-2xl mx-auto mb-12">
            Be the first to wear our most exquisite, newly crafted designs. 
            Impeccable details matched with timeless artistry.
          </p>
          <Link href="/products" className="inline-block border border-black text-black px-8 py-3 uppercase tracking-widest text-xs font-semibold hover:bg-black hover:text-white transition-colors duration-300">
            View All Jewelry
          </Link>
        </div>
      </section>

      {/* Global CSS for custom animations that can be done simply inline or globally */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes fade-in-up {
          0% {
            opacity: 0;
            transform: translateY(20px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}} />
    </div>
  );
}
