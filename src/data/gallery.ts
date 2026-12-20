export type GalleryImage = {
  id: string;
  src: string;
  alt: string;
  caption: string;
  /** Grid footprint on the gallery wall. */
  size: "wide" | "tall" | "standard";
};

export const galleryImages: GalleryImage[] = [
  {
    id: "dining-room",
    src: "/images/hero-interior.jpg",
    alt: "Elegant, dimly lit dining room with set tables",
    caption: "The dining room, set for the evening",
    size: "wide",
  },
  {
    id: "chef-plating",
    src: "/images/chef-plating.jpg",
    alt: "Chef carefully plating a dish under a warm copper lamp",
    caption: "Plated to order, finished by hand",
    size: "tall",
  },
  {
    id: "margherita",
    src: "/images/margherita-pizza.jpg",
    alt: "Margherita pizza with fresh mozzarella and basil leaves",
    caption: "Wood-fired margherita, blistered edges",
    size: "standard",
  },
  {
    id: "latte-art",
    src: "/images/latte-art.jpg",
    alt: "Cup of coffee with heart latte art on a dark table",
    caption: "Coffee, poured with care",
    size: "standard",
  },
  {
    id: "warm-interior",
    src: "/images/about-interior.jpg",
    alt: "Warm restaurant interior with set dining tables",
    caption: "A room designed to slow you down",
    size: "standard",
  },
  {
    id: "mocktail",
    src: "/images/signature-mocktail.jpg",
    alt: "Signature berry and citrus mocktail garnished with mint",
    caption: "Our signature berry and citrus mocktail",
    size: "standard",
  },
  {
    id: "evening-bistro",
    src: "/images/bistro-evening.jpg",
    alt: "Warmly lit restaurant tables set for evening service",
    caption: "Evenings at NOIR TABLE",
    size: "wide",
  },
  {
    id: "lava-cake",
    src: "/images/chocolate-lava-cake.jpg",
    alt: "Rich chocolate lava cake with chocolate sauce being poured over it",
    caption: "Chocolate lava cake, served warm",
    size: "standard",
  },
];
