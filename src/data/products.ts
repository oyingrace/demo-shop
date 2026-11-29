export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: "hoodies" | "tees" | "caps" | "bags";
  color: string;
  image: string; // path under /assets/
  sizes: string[];
  inStock: boolean;
}

export const products: Product[] = [
  {
    id: "red-hoodie-classic",
    name: "Classic Red Hoodie",
    description:
      "A warm, cozy pullover hoodie in a vibrant red. 100% cotton fleece with kangaroo pocket.",
    price: 8.99,
    category: "hoodies",
    color: "red",
    image: "/assets/red-hoodie.png",
    sizes: ["S", "M", "L", "XL"],
    inStock: true,
  },
  {
    id: "navy-hoodie-zip",
    name: "Navy Zip-Up Hoodie",
    description:
      "Full-zip hoodie in deep navy blue. Lightweight and perfect for layering.",
    price: 12.5,
    category: "hoodies",
    color: "navy",
    image: "/assets/navy-hoodie.png",
    sizes: ["S", "M", "L", "XL", "XXL"],
    inStock: true,
  },
  {
    id: "black-hoodie-oversized",
    name: "Oversized Black Hoodie",
    description:
      "Relaxed-fit oversized hoodie in jet black. Drop shoulders and ribbed cuffs.",
    price: 14.99,
    category: "hoodies",
    color: "black",
    image: "/assets/black-hoodie.png",
    sizes: ["M", "L", "XL", "XXL"],
    inStock: true,
  },
  {
    id: "white-tee-essential",
    name: "Essential White Tee",
    description:
      "Crisp white crew-neck t-shirt. Pre-shrunk cotton, tagless comfort.",
    price: 5.99,
    category: "tees",
    color: "white",
    image: "/assets/white-tee.png",
    sizes: ["XS", "S", "M", "L", "XL"],
    inStock: true,
  },
  {
    id: "green-tee-graphic",
    name: "Forest Green Graphic Tee",
    description:
      'Soft forest green tee with minimal "CORA" logo. Ring-spun cotton.',
    price: 7.5,
    category: "tees",
    color: "green",
    image: "/assets/forest-green-tee.png",
    sizes: ["S", "M", "L", "XL"],
    inStock: true,
  },
  {
    id: "red-cap-snapback",
    name: "Red Snapback Cap",
    description:
      "Structured snapback cap in bright red. Embroidered eyelets, adjustable snap closure.",
    price: 4.99,
    category: "caps",
    color: "red",
    image: "/assets/red-cap.png",
    sizes: ["One Size"],
    inStock: true,
  },
  {
    id: "black-tote-canvas",
    name: "Black Canvas Tote Bag",
    description:
      "Durable canvas tote in black. Reinforced handles, internal pocket.",
    price: 6.99,
    category: "bags",
    color: "black",
    image: "/assets/black-tote.png",
    sizes: ["One Size"],
    inStock: true,
  },
  {
    id: "burgundy-hoodie-premium",
    name: "Premium Burgundy Hoodie",
    description:
      "Heavyweight French terry hoodie in rich burgundy. Double-lined hood, metal grommets.",
    price: 9.99,
    category: "hoodies",
    color: "burgundy",
    image: "/assets/burgundy-hoodie.png",
    sizes: ["S", "M", "L", "XL"],
    inStock: true,
  },
];

export function searchProducts(
  query?: string,
  maxPrice?: number,
  category?: string
): Product[] {
  let results = products.filter((p) => p.inStock);

  if (category) {
    results = results.filter(
      (p) => p.category.toLowerCase() === category.toLowerCase()
    );
  }
  if (maxPrice !== undefined && maxPrice > 0) {
    results = results.filter((p) => p.price <= maxPrice);
  }
  if (query) {
    const q = query.toLowerCase();
    results = results.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.color.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    );
  }

  return results;
}

export function getProduct(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}
