export interface Product {
  id: string;
  name: string;
  malayName: string;
  category: 'bakery' | 'espresso' | 'signature' | 'pastry';
  price: number;
  description: string;
  malayDescription: string;
  image: string;
  details?: string[];
  tasteNotes?: string[];
  prepTime?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  rating: number;
}

export const GALLERY_ITEMS: Product[] = [
  {
    id: "gal-1",
    name: "Rustic Classic Sourdough",
    malayName: "Roti Sourdough Klasik",
    category: "bakery",
    price: 18.00,
    description: "48-hour slow fermented wild yeast sourdough with a dark caramelized crust and open-crumb interior.",
    malayDescription: "Sourdough yis liar yang difermentasi perlahan selama 48 jam dengan kerak karamel gelap dan tekstur lembut.",
    image: "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&q=80&w=800",
    tasteNotes: ["Tangy", "Chewy", "Nutty Crust"],
    prepTime: "Baked Fresh Daily at 6:00 AM"
  },
  {
    id: "gal-2",
    name: "Artisan French Croissant",
    malayName: "Croissant Mentega Perancis",
    category: "pastry",
    price: 9.50,
    description: "Laminated with premium AOP Normandy butter, offering 81 delicate layers of crispy, golden-brown perfection.",
    malayDescription: "Dibuat dengan mentega premium AOP Normandy, menghasilkan 81 lapisan pastri yang rangup dan keemasan.",
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=800",
    tasteNotes: ["Buttery", "Flaky", "Melt-in-mouth"],
    prepTime: "Baked Fresh Every 3 Hours"
  },
  {
    id: "gal-3",
    name: "Classic Espresso Blend",
    malayName: "Kopi Espresso Tempatan",
    category: "espresso",
    price: 11.00,
    description: "A balanced profile of Sumatra Gayo and Local Liberica beans. Notes of dark chocolate, brown sugar, and a hint of stone fruit.",
    malayDescription: "Adunan seimbang biji kopi Sumatra Gayo dan Liberica Tempatan. Mempunyai nota coklat gelap dan gula merah.",
    image: "https://images.unsplash.com/photo-1510972527409-cef190317417?auto=format&fit=crop&q=80&w=800",
    tasteNotes: ["Dark Chocolate", "Caramel", "Creamy Body"],
    prepTime: "Hand-pulled on La Marzocco KB90"
  },
  {
    id: "gal-4",
    name: "Smoked Gula Melaka Latte",
    malayName: "Kopi Kelapa Gula Melaka",
    category: "signature",
    price: 14.50,
    description: "Double espresso shot combined with smooth coconut-infused milk and drizzled with organic, smoky Gula Melaka syrup.",
    malayDescription: "Dua syot espresso digabungkan dengan susu kelapa berkrim dan sirap Gula Melaka organik yang kaya aroma.",
    image: "https://images.unsplash.com/photo-1570968915860-54d5c301fc9f?auto=format&fit=crop&q=80&w=800",
    tasteNotes: ["Smoky Sweet", "Coconut Creamy", "Bold Espresso"],
    prepTime: "Barista Crafted Signature"
  },
  {
    id: "gal-5",
    name: "Uji Matcha Rose Danish",
    malayName: "Danish Matcha Rose",
    category: "pastry",
    price: 13.00,
    description: "Flaky circular croissant swirl filled with Uji Matcha custard and decorated with delicate crystallised rose petals.",
    malayDescription: "Pusingan croissant rangup berinti kastard Matcha Uji dan dihiasi kelopak bunga mawar kristal yang harum.",
    image: "https://images.unsplash.com/photo-1608686207856-001b95cf60ca?auto=format&fit=crop&q=80&w=800",
    tasteNotes: ["Earthy Matcha", "Floral Rose", "Crunchy Pastry"],
    prepTime: "Extremely Limited Daily Batch"
  }
];

export const FULL_MENU: Product[] = [
  // Bakery
  {
    id: "m-1",
    name: "Rustic Classic Sourdough",
    malayName: "Roti Sourdough Klasik",
    category: "bakery",
    price: 18.00,
    description: "Slow-fermented wild yeast loaf, perfect with butter.",
    malayDescription: "Sourdough yis liar berkualiti tinggi, sangat sesuai dimakan bersama mentega.",
    image: "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: "m-2",
    name: "Multi-Seed Healthy Loaf",
    malayName: "Roti Sourdough Berbiji",
    category: "bakery",
    price: 20.00,
    description: "Sourdough packed with flaxseed, pumpkin seeds, and toasted black sesame.",
    malayDescription: "Sourdough padat dengan biji rami, biji labu, dan bijan hitam panggang.",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: "m-3",
    name: "Soft Brioche Loaf",
    malayName: "Roti Brioche Lembut",
    category: "bakery",
    price: 15.00,
    description: "Enriched buttery bread with a golden-feathered crumb. Perfect for French toast.",
    malayDescription: "Roti mentega yang sangat lembut dengan serat keemasan. Sangat sesuai untuk roti bakar Perancis.",
    image: "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?auto=format&fit=crop&q=80&w=400"
  },
  
  // Pastry
  {
    id: "m-4",
    name: "Artisan French Croissant",
    malayName: "Croissant Mentega Perancis",
    category: "pastry",
    price: 9.50,
    description: "Laminated flaky layers using 100% Normandy Butter.",
    malayDescription: "Lapisan pastri rangup menggunakan 100% Mentega Normandy.",
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: "m-5",
    name: "Pain au Chocolat",
    malayName: "Pain au Chocolat Klasik",
    category: "pastry",
    price: 11.00,
    description: "Golden pastry surrounding two bars of dark Valrhona chocolate.",
    malayDescription: "Pastri keemasan mengelilingi dua bar coklat gelap Valrhona premium.",
    image: "https://images.unsplash.com/photo-1608198093002-ad4e005484ec?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: "m-6",
    name: "Almond Twice-Baked Croissant",
    malayName: "Croissant Badam Panggang",
    category: "pastry",
    price: 13.50,
    description: "Filled with rich almond frangipane cream and topped with toasted almond flakes.",
    malayDescription: "Berinti krim frangipane badam yang padat dan ditaburi kepingan badam panggang.",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: "m-7",
    name: "Fresh Strawberry Custard Danish",
    malayName: "Danish Strawberi Kastard",
    category: "pastry",
    price: 12.00,
    description: "Crispy danish pastry topped with silky vanilla custard and fresh glazed strawberries.",
    malayDescription: "Pastri danish rangup dengan krim vanila sutera dan strawberi segar.",
    image: "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&q=80&w=400"
  },

  // Espresso
  {
    id: "m-8",
    name: "Black Coffee (Espresso / Americano)",
    malayName: "Kopi Hitam Klasik",
    category: "espresso",
    price: 8.50,
    description: "Our signature blend extracted perfectly, served hot or iced.",
    malayDescription: "Kopi hitam daripada adunan tandatangan, dihidangkan panas atau sejuk.",
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: "m-9",
    name: "Flat White / Latte",
    malayName: "Kopi Susu Flat White",
    category: "espresso",
    price: 11.00,
    description: "Rich espresso combined with textured, velvety steamed milk.",
    malayDescription: "Espresso pekat digabungkan dengan susu stim bertekstur baldu.",
    image: "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: "m-10",
    name: "Spanish Latte",
    malayName: "Kopi Susu Sepanyol",
    category: "espresso",
    price: 12.50,
    description: "Espresso with steamed milk and a touch of condensed milk for a sweet finish.",
    malayDescription: "Espresso dengan susu stim dan sentuhan susu pekat untuk kemanisan lembut.",
    image: "https://images.unsplash.com/photo-1570968915860-54d5c301fc9f?auto=format&fit=crop&q=80&w=400"
  },

  // Signature
  {
    id: "m-11",
    name: "Smoked Gula Melaka Latte",
    malayName: "Kopi Kelapa Gula Melaka",
    category: "signature",
    price: 14.50,
    description: "Espresso, coconut milk, and wood-fire roasted premium Gula Melaka.",
    malayDescription: "Espresso, susu kelapa, dan Gula Melaka premium panggang kayu api.",
    image: "https://images.unsplash.com/photo-1570968915860-54d5c301fc9f?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: "m-12",
    name: "Pandan Infused Cold Brew",
    malayName: "Kopi Sejuk Infusi Pandan",
    category: "signature",
    price: 15.00,
    description: "16-hour slow extracted cold brew infused with organic pandan leaves, topped with foam.",
    malayDescription: "Kopi sejuk diekstrak selama 16 jam bersama daun pandan segar, disalut buih krim.",
    image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: "m-13",
    name: "Rosemary Citrus Espresso Tonic",
    malayName: "Totonik Espresso Rosemary",
    category: "signature",
    price: 14.00,
    description: "Fizzy tonic water, fresh grapefruit slice, rosemary sprig, and a shot of espresso.",
    malayDescription: "Air tonik berkarbonat, hirisan limau gedang segar, rosemary, dan espresso syot.",
    image: "https://images.unsplash.com/photo-1513530534585-c7b1394c6d51?auto=format&fit=crop&q=80&w=400"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t-1",
    name: "Aizat Rahman",
    role: "Local Food Critic",
    quote: "The sourdough here is hands down the best in town. The sour tang is perfectly balanced with a beautiful chewy, crunchy crust. Also, that Gula Melaka Latte is sensational!",
    rating: 5
  },
  {
    id: "t-2",
    name: "Sarah Lim",
    role: "Regular Customer & Coffee Lover",
    quote: "I visit every Saturday morning just for their warm French butter croissants. It literally flakes everywhere and pairs so beautifully with their smooth Flat White.",
    rating: 5
  },
  {
    id: "t-3",
    name: "Khairul Nizam",
    role: "Pastry Enthusiast",
    quote: "The horizontal scrolling gallery on their site actually made me come here, and the food lived up to the hype! Highly recommend the Pandan Cold Brew and Danish pastries.",
    rating: 5
  }
];

