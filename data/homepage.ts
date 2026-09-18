import { Feature, HeroSlide, PromoBanner } from "@/types";

export const heroSlides: HeroSlide[] = [
  {
    id: "1",
    image: "/hero/hero-1.jpg",
    headline: "Live well, every ordinary day.",
    description:
      "A considered edit of home, kitchen, travel, and everyday pieces — designed for comfort, usefulness, and a quieter kind of style.",
    ctaText: "Shop the Collection",
    ctaLink: "/shop",
    secondaryCtaText: "Explore Home",
    secondaryCtaLink: "/categories/home",
  },
];

export const features: Feature[] = [
  {
    id: "1",
    icon: "truck",
    title: "Complimentary Shipping",
    description: "Free standard shipping on orders over $75.",
  },
  {
    id: "2",
    icon: "rotate",
    title: "Thirty-Day Returns",
    description: "Send it back unused within 30 days if it isn’t right.",
  },
  {
    id: "3",
    icon: "shield",
    title: "Secure Checkout",
    description: "Encrypted payment for a straightforward, demo-ready checkout.",
  },
];

export const dealsEndTime = "2026-12-31T18:00:00.000Z";

export const homepageDealsSlugs = [
  "highland-linen-duvet",
  "morning-stovetop-kettle",
  "hotel-cotton-bath-towels",
  "merino-crew-sweater",
  "porch-bluetooth-speaker",
  "insulated-travel-tumbler",
] as const;

export const homepageBestsellerSlugs = [
  "hotel-cotton-bath-towels",
  "homestead-ceramic-mug",
  "slim-leather-bifold",
  "studio-yoga-mat",
  "overnight-canvas-weekender",
  "river-stone-dinner-plates",
  "hearth-knit-throw",
  "beeswax-scented-candle",
] as const;

export const homepageFeaturedSlugs = [
  "highland-linen-duvet",
  "hearth-knit-throw",
  "ceramic-table-lamp",
  "stoneware-floor-vase",
  "porchlight-bud-vases",
  "seagrass-storage-basket",
  "cedar-lane-side-table",
  "round-wall-mirror",
] as const;

export const homepageNewArrivalSlugs = [
  "rolling-carry-suitcase",
  "quiet-e-reader",
  "arc-floor-lamp",
  "afternoon-tea-set",
  "field-wristwatch",
  "utility-overshirt",
] as const;

export const editorialShowcaseSlugs = [
  "river-stone-dinner-plates",
  "grove-cutting-board",
  "homestead-ceramic-mug",
  "morning-stovetop-kettle",
] as const;

export const homeLivingSlugs = [
  "highland-linen-duvet",
  "hearth-knit-throw",
  "ceramic-table-lamp",
] as const;

export const secondaryCollectionSlugs = [
  "overnight-canvas-weekender",
  "commuter-daypack",
  "travel-document-sleeve",
  "leather-luggage-tag",
] as const;

export const lifestyleTiles = [
  {
    title: "Home",
    description: "Rooms that feel lived in, not staged.",
    href: "/categories/home",
    image: "/banners/lifestyle-home.jpg",
    span: "large",
  },
  {
    title: "Kitchen & Dining",
    description: "Tableware for weeknights and weekends.",
    href: "/categories/kitchen-dining",
    image: "/banners/lifestyle-kitchen.jpg",
    span: "large",
  },
  {
    title: "Outdoor & Patio",
    description: "Slow hours outside.",
    href: "/categories/outdoor-patio",
    image: "/categories/outdoor-patio.jpg",
    span: "small",
  },
  {
    title: "Travel",
    description: "Packed with intention.",
    href: "/categories/travel",
    image: "/categories/travel.jpg",
    span: "small",
  },
  {
    title: "Workspace",
    description: "A calmer desk.",
    href: "/categories/workspace",
    image: "/categories/workspace.jpg",
    span: "small",
  },
  {
    title: "Gifts",
    description: "Easy to give.",
    href: "/categories/gifts",
    image: "/categories/gifts.jpg",
    span: "small",
  },
];

export const promotionalBanner: PromoBanner = {
  id: "1",
  title: "The seasonal edit is here.",
  description:
    "A smaller selection of pieces for cooler evenings, slower mornings, and rooms that ask for a little more warmth.",
  buttonText: "Shop the Edit",
  buttonLink: "/shop?sale=true",
  image: "/banners/promo.jpg",
};

export const aboutSection = {
  title: "Designed for how life actually happens.",
  description:
    "DNA E-COMM LLC curates useful, attractive products for contemporary living — the kind of pieces you reach for without thinking twice. Comfort, quality, and everyday utility matter more than novelty.",
  checklist: [
    "Thoughtful products for home and daily life",
    "A mix of comfort, design, and practicality",
    "Straightforward shopping from browse to checkout",
    "Customer care that answers by email",
  ],
  buttonText: "Our Approach",
  buttonLink: "/about",
  image: "/banners/about.jpg",
};

export const featuredCollection = {
  title: "Featured Collection",
  description: "The house edit — bedding, lighting, and objects that settle a room.",
  bannerImage: "/banners/featured.jpg",
  categorySlug: "home",
};

export const editorialShowcase = {
  eyebrow: "At the table",
  title: "Kitchen, without the clutter.",
  description:
    "Stoneware, wood, and quiet tools for meals that don’t need an occasion. Pieces that earn their place on the counter.",
  image: "/banners/editorial-kitchen.jpg",
  ctaText: "Shop Kitchen & Dining",
  ctaLink: "/categories/kitchen-dining",
};

export const homeLivingFeature = {
  eyebrow: "Home & Everyday Living",
  title: "Rooms with a slower pulse.",
  description:
    "White bedding, a knit throw, a lamp that actually gets used. The home collection is built around comfort you can live in.",
  image: "/banners/home-living.jpg",
  ctaText: "Shop Home",
  ctaLink: "/categories/home",
};

export const seasonalFeature = {
  eyebrow: "Seasonal",
  title: "Evenings that linger outside.",
  description:
    "A picnic blanket, a watering can, a speaker for the porch. Outdoor pieces for the hours between work and dinner.",
  image: "/banners/seasonal.jpg",
  ctaText: "Shop Outdoor & Patio",
  ctaLink: "/categories/outdoor-patio",
};

export const secondaryCollection = {
  title: "Packed for the weekend.",
  description: "Weekenders, daypacks, and small travel pieces with a little more intention.",
  ctaText: "Shop Travel",
  ctaLink: "/categories/travel",
};

export const bestSellerTabs = [
  { label: "All", slug: "all" },
  { label: "Home", slug: "home" },
  { label: "Kitchen", slug: "kitchen-dining" },
  { label: "Travel", slug: "travel" },
  { label: "Apparel", slug: "apparel" },
];

export const newsletter = {
  title: "Notes from the house.",
  description: "New arrivals, seasonal edits, and a few useful things — sent occasionally.",
  placeholder: "Email address",
  buttonText: "Subscribe",
};

export const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
];
