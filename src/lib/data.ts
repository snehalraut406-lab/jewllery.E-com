export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  category: 'Rings' | 'Necklaces' | 'Earrings' | 'Bracelets';
  image: string;
  material: string;
}

export const products: Product[] = [
  {
    id: "1",
    name: "Diamond Ring",
    price: 1250,
    description: "A stunning eternity ring set with brilliant-cut diamonds in 18k white gold.",
    category: "Rings",
    image: "/assets/images/diamond-ring.png",
    material: "18k White Gold, Diamond"
  },
  {
    id: "2",
    name: "Classic Necklace",
    price: 850,
    description: "A timeless solitaire diamond pendant suspended from a delicate yellow gold chain.",
    category: "Necklaces",
    image: "/assets/images/classic-necklace.png",
    material: "18k Yellow Gold, Diamond"
  },
  {
    id: "3",
    name: "Pearl Drop Earrings",
    price: 450,
    description: "Lustrous South Sea pearls gracefully dropping from diamond-studded hooks.",
    category: "Earrings",
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=800&auto=format&fit=crop",
    material: "14k White Gold, Pearl, Diamond"
  },
  {
    id: "4",
    name: "Sapphire Halo Ring",
    price: 2100,
    description: "A mesmerizing deep blue sapphire surrounded by a halo of micro-pave diamonds.",
    category: "Rings",
    image: "/assets/images/sapphire-halo-ring.png",
    material: "Platinum, Sapphire, Diamond"
  },
  {
    id: "5",
    name: "Tennis Bracelet",
    price: 3400,
    description: "An exquisite uninterrupted circle of identically cut diamonds.",
    category: "Bracelets",
    image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=800&auto=format&fit=crop",
    material: "18k White Gold, Diamond"
  },
  {
    id: "6",
    name: "Call Chin Necklace",
    price: 650,
    description: "A sophisticated and minimalist designer chain necklace.",
    category: "Necklaces",
    image: "/assets/images/call-chin-necklace.png",
    material: "18k Yellow Gold"
  }
];
