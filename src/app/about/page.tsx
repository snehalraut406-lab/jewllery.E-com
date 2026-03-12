import ImageWithFallback from "@/components/ImageWithFallback";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-transparent pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-serif tracking-tight text-zinc-900 mb-6">Our Legacy</h1>
          <div className="w-24 h-px bg-zinc-300 mx-auto mb-8"></div>
          <p className="max-w-2xl mx-auto text-lg text-zinc-500 font-light leading-relaxed">
            Crafting timeless elegance for the modern individual. LuxeAura was founded on the principles 
            of exceptional artistry, ethical sourcing, and a passion for capturing the light in every moment.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-24">
          <div className="relative aspect-[4/5] overflow-hidden bg-zinc-100">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1573408302185-9127fe5a9200?q=80&w=1200&auto=format&fit=crop"
              alt="Jewelry workspace"
              fill
              className="object-cover"
            />
          </div>
          <div className="space-y-6">
            <h2 className="text-3xl font-serif text-zinc-900">Artisan Craftsmanship</h2>
            <p className="text-zinc-600 font-light leading-relaxed">
              Every piece in our collection is born from a meticulous process of design and 
              refinement. Our master jewelers combine centuries-old techniques with modern 
              precision to create adornments that are as durable as they are beautiful.
            </p>
            <p className="text-zinc-600 font-light leading-relaxed">
              We believe that jewelry is more than just an accessory; it's a legacy. 
              Whether it's a signature necklace or an engagement ring, each item is 
              designed to be passed down through generations.
            </p>
            <div className="pt-4">
              <div className="grid grid-cols-2 gap-8 border-t border-zinc-100 pt-8">
                <div>
                  <h4 className="text-sm font-semibold uppercase tracking-widest text-zinc-900 mb-2">Handmade</h4>
                  <p className="text-xs text-zinc-500 uppercase tracking-widest">In our London Atelier</p>
                </div>
                <div>
                  <h4 className="text-sm font-semibold uppercase tracking-widest text-zinc-900 mb-2">Sourcing</h4>
                  <p className="text-xs text-zinc-500 uppercase tracking-widest">Ethically Certified</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-zinc-50 p-12 md:p-24 text-center">
          <h2 className="text-3xl font-serif text-zinc-900 mb-8">Our Philosophy</h2>
          <div className="max-w-3xl mx-auto space-y-8 italic text-zinc-600 font-light text-xl leading-loose">
            "We don't just sell jewelry; we curate memories that sparkle. Our goal is to make 
            the rare accessible and the beautiful eternal."
          </div>
          <div className="mt-8 text-sm uppercase tracking-[0.2em] font-semibold text-zinc-400">
            — The LuxeAura Team
          </div>
        </div>
      </div>
    </div>
  );
}
