import { withBase } from "@/utils/paths";

const productAsset = (fileName: string) => withBase(`/assets/product/drops/${fileName}`);

export type ProductDrop = {
  slug: string;
  title: string;
  price: string;
  badge: string;
  rating: string;
  primaryImage: string;
  hoverImage: string;
  itemNumber: string;
  detailTitle: string;
  detailSubtitle: string;
  features: string[];
  detailCopy: string;
};

const rawProductDrops: ProductDrop[] = [
  {
    slug: "variety-crew-3-pack",
    title: "Variety Crew 3-Pack",
    price: "$45.00 USD",
    badge: "Best Seller!",
    rating: "5.0",
    primaryImage: productAsset("variety-crew-3-pack-primary.jpg"),
    hoverImage: productAsset("variety-crew-3-pack-hover.jpg"),
    itemNumber: "CREW-3PK",
    detailTitle: "Custom Crew 3-Pack",
    detailSubtitle: "Built for assorted team, retail, and event packs",
    features: ["3-pair bundle format", "Logo-ready crew height", "Mixed artwork options", "Retail sleeve available", "Team reorder friendly"],
    detailCopy: "A flexible crew-pack direction for buyers who want a small collection feel without building a full product line from scratch."
  },
  {
    slug: "western-pack",
    title: "Western Pack",
    price: "$90.00 USD",
    badge: "Limited Edition",
    rating: "5.0",
    primaryImage: productAsset("western-pack-primary.png"),
    hoverImage: productAsset("western-pack-hover.png"),
    itemNumber: "PACK-WEST",
    detailTitle: "Custom Western Sock Pack",
    detailSubtitle: "Built for themed drops and merchandise programs",
    features: ["Multi-design pack", "Jacquard logo option", "Event merch ready", "Custom card packaging", "Repeat drop support"],
    detailCopy: "A themed sock pack direction for brands, clubs, and events that need several coordinated designs in one program."
  },
  {
    slug: "horseshoe",
    title: "Horseshoe",
    price: "$16.00 USD",
    badge: "Limited Edition",
    rating: "5.0",
    primaryImage: productAsset("horseshoe-primary.jpg"),
    hoverImage: productAsset("horseshoe-hover.jpg"),
    itemNumber: "ICON-HSH",
    detailTitle: "Custom Icon Crew Socks",
    detailSubtitle: "Built for simple logo-led merchandise",
    features: ["Single icon artwork", "Clean white base", "Crew cuff profile", "Knitted artwork option", "Low-risk sample path"],
    detailCopy: "A simple icon-led sock direction for buyers who want one strong mark, clean proofing, and easy production approval."
  },
  {
    slug: "outlaw-crossbones",
    title: "Outlaw Crossbones",
    price: "$16.00 USD",
    badge: "Limited Edition",
    rating: "5.0",
    primaryImage: productAsset("outlaw-crossbones-primary.jpg"),
    hoverImage: productAsset("outlaw-crossbones-hover.jpg"),
    itemNumber: "ICON-SKULL",
    detailTitle: "Custom Graphic Crew Socks",
    detailSubtitle: "Built for bold mascot and artwork drops",
    features: ["Statement artwork", "High-contrast proofing", "Crew sock base", "Brand color support", "Retail pack option"],
    detailCopy: "A bolder graphic sock direction for brands and events that need artwork to read clearly on a clean sock base."
  },
  {
    slug: "denim-square-stripes",
    title: "Denim Square Stripes",
    price: "$16.00 USD",
    badge: "Limited Edition",
    rating: "5.0",
    primaryImage: productAsset("denim-square-stripes-primary.jpg"),
    hoverImage: productAsset("denim-square-stripes-hover.jpg"),
    itemNumber: "STRP-DENIM",
    detailTitle: "Custom Stripe Crew Socks",
    detailSubtitle: "Built for color-blocked team programs",
    features: ["Stripe color control", "Club color matching", "Crew cuff profile", "Private-label friendly", "Fast reorder logic"],
    detailCopy: "A stripe-led custom sock direction for teams and brands that want recognizable color without heavy artwork."
  },
  {
    slug: "diamond-stripes",
    title: "Diamond Stripes",
    price: "$16.00 USD",
    badge: "Limited Edition",
    rating: "5.0",
    primaryImage: productAsset("diamond-stripes-primary.jpg"),
    hoverImage: productAsset("diamond-stripes-hover.jpg"),
    itemNumber: "STRP-DIAM",
    detailTitle: "Custom Pattern Crew Socks",
    detailSubtitle: "Built for small pattern and color stories",
    features: ["Pattern repeat support", "Warm color palette", "Logo placement option", "Sample-first approval", "Retail card available"],
    detailCopy: "A pattern-first direction for buyers who want socks to feel designed, not only logo stamped."
  },
  {
    slug: "cowboy-boot",
    title: "Cowboy Boot",
    price: "$16.00 USD",
    badge: "Limited Edition",
    rating: "5.0",
    primaryImage: productAsset("cowboy-boot-primary.jpg"),
    hoverImage: productAsset("cowboy-boot-hover.jpg"),
    itemNumber: "ICON-BOOT",
    detailTitle: "Custom Motif Crew Socks",
    detailSubtitle: "Built for icon collections and gift programs",
    features: ["Small motif artwork", "White base option", "Gift-ready packaging", "Club shop friendly", "MOQ planning support"],
    detailCopy: "A motif-based sock direction for merch programs that need small artwork to stay crisp and easy to repeat."
  },
  {
    slug: "cowboy-smiley",
    title: "Cowboy Smiley",
    price: "$16.00 USD",
    badge: "Limited Edition",
    rating: "5.0",
    primaryImage: productAsset("cowboy-smiley-primary.jpg"),
    hoverImage: productAsset("cowboy-smiley-hover.jpg"),
    itemNumber: "ICON-SMILE",
    detailTitle: "Custom Character Crew Socks",
    detailSubtitle: "Built for playful brand marks and fan drops",
    features: ["Character artwork", "Small-batch sample path", "Color proof support", "Retail-ready option", "Campaign drop friendly"],
    detailCopy: "A character-led sock direction for brands and clubs that want a lighter, more collectible product."
  },
  {
    slug: "freedom-collection-pack",
    title: "Freedom Collection Pack",
    price: "$45.00 USD",
    badge: "New Drop",
    rating: "5.0",
    primaryImage: productAsset("freedom-collection-pack-primary.png"),
    hoverImage: productAsset("freedom-collection-pack-hover.jpg"),
    itemNumber: "PACK-FRDM",
    detailTitle: "Custom Event Sock Pack",
    detailSubtitle: "Built for seasonal campaigns, tournament shops, and limited merch drops",
    features: ["Coordinated pack story", "Logo and color adaptation", "Retail sleeve option", "Seasonal artwork support", "Repeatable launch format"],
    detailCopy: "A collection-style direction for buyers who want several related designs to feel like one finished product drop."
  },
  {
    slug: "spring-smileys-stripes",
    title: "Spring Smileys + Stripes",
    price: "$45.00 USD",
    badge: "Pack Option",
    rating: "5.0",
    primaryImage: productAsset("spring-smileys-stripes-primary.jpg"),
    hoverImage: productAsset("spring-smileys-stripes-hover.jpg"),
    itemNumber: "PACK-SPRG",
    detailTitle: "Custom Mixed Graphic Pack",
    detailSubtitle: "Built for clubs, shops, and creators that need variety without losing brand consistency",
    features: ["Mixed graphic pack", "Bright color matching", "Logo placement planning", "Bundle-ready packaging", "Small collection sampling"],
    detailCopy: "A playful mixed-pack direction for programs that need a softer lifestyle feel while still keeping production practical."
  },
  {
    slug: "flower-pack",
    title: "Flower Pack",
    price: "$45.00 USD",
    badge: "Retail Ready",
    rating: "5.0",
    primaryImage: productAsset("flower-pack-primary.jpg"),
    hoverImage: productAsset("flower-pack-hover.jpg"),
    itemNumber: "PACK-FLWR",
    detailTitle: "Custom Lifestyle Sock Pack",
    detailSubtitle: "Built for gift sets, boutique retail, and soft seasonal themes",
    features: ["Lifestyle artwork direction", "Soft color palette", "Pack card available", "Retail shelf friendly", "Gift-ready production"],
    detailCopy: "A softer product-pack direction for buyers who want socks to feel like an easy gift item, not only a team uniform."
  },
  {
    slug: "blank-base-crew",
    title: "Blank Base Crew",
    price: "$16.00 USD",
    badge: "Core Base",
    rating: "5.0",
    primaryImage: productAsset("blank-base-crew-primary.png"),
    hoverImage: productAsset("blank-base-crew-hover.jpg"),
    itemNumber: "BASE-BLNK",
    detailTitle: "Custom Blank Base Socks",
    detailSubtitle: "Built for buyers who want a clean base before adding logo, cuff, or packaging details",
    features: ["Clean base program", "Multiple height options", "Logo-ready cuff", "Colorway planning", "Fast reorder path"],
    detailCopy: "A clean foundation for private-label and team programs that want simple socks with controlled color, fit, and packaging."
  },
  {
    slug: "smiley-logo-crew",
    title: "Smiley Logo Crew",
    price: "$16.00 USD",
    badge: "Icon Ready",
    rating: "5.0",
    primaryImage: productAsset("smiley-logo-crew-primary.png"),
    hoverImage: productAsset("smiley-logo-crew-hover.png"),
    itemNumber: "ICON-SMLY",
    detailTitle: "Custom Small Logo Crew Socks",
    detailSubtitle: "Built for simple marks, member merch, and easy-to-approve artwork",
    features: ["Small logo artwork", "High contrast proofing", "Crew sock profile", "Member shop friendly", "Low-risk sample approval"],
    detailCopy: "A simple logo-led direction for teams and clubs that want one mark to carry the product cleanly."
  },
  {
    slug: "club-stripe-crew",
    title: "Club Stripe Crew",
    price: "$16.00 USD",
    badge: "Team Color",
    rating: "5.0",
    primaryImage: productAsset("club-stripe-crew-primary.png"),
    hoverImage: productAsset("club-stripe-crew-hover.gif"),
    itemNumber: "STRP-CLUB",
    detailTitle: "Custom Club Stripe Socks",
    detailSubtitle: "Built for club colors, team uniforms, and clean repeat orders",
    features: ["Stripe layout control", "Pantone-style color matching", "Crew and quarter options", "Team roster sizing", "Easy replenishment"],
    detailCopy: "A practical stripe direction for teams and clubs that need color identity to read clearly from a distance."
  },
  {
    slug: "bolt-design-crew",
    title: "Bolt Design Crew",
    price: "$16.00 USD",
    badge: "Graphic Base",
    rating: "5.0",
    primaryImage: productAsset("bolt-design-crew-primary.png"),
    hoverImage: productAsset("bolt-design-crew-hover.jpg"),
    itemNumber: "GRPH-BOLT",
    detailTitle: "Custom Graphic Pattern Socks",
    detailSubtitle: "Built for bolder designs that still need clean knitting and color proofing",
    features: ["Repeat pattern artwork", "Logo integration option", "Color proof before sample", "Retail-ready finish", "Campaign drop support"],
    detailCopy: "A graphic pattern direction for brands and events that want more movement than a plain logo sock."
  },
  {
    slug: "night-mode-crew",
    title: "Night Mode Crew",
    price: "$16.00 USD",
    badge: "Dark Base",
    rating: "5.0",
    primaryImage: productAsset("night-mode-crew-primary.png"),
    hoverImage: productAsset("night-mode-crew-hover.png"),
    itemNumber: "BASE-NITE",
    detailTitle: "Custom Dark Base Socks",
    detailSubtitle: "Built for black-base uniforms, premium merch, and understated retail programs",
    features: ["Dark ground color", "Crisp logo contrast", "Athletic or lifestyle fit", "Premium packaging option", "Private-label friendly"],
    detailCopy: "A dark-base direction for buyers who want a cleaner, more premium sock without making every detail loud."
  },
  {
    slug: "college-mascot-crew",
    title: "College Mascot Crew",
    price: "$16.00 USD",
    badge: "Mascot Ready",
    rating: "5.0",
    primaryImage: productAsset("college-mascot-crew-primary.png"),
    hoverImage: productAsset("college-mascot-crew-hover.png"),
    itemNumber: "MASC-CREW",
    detailTitle: "Custom Mascot Crew Socks",
    detailSubtitle: "Built for schools, supporter clubs, and licensed-style fan merchandise",
    features: ["Mascot artwork planning", "School color matching", "Crew or quarter height", "Retail hanger card option", "Event delivery planning"],
    detailCopy: "A mascot-led direction for teams and organizations that need artwork to stay recognizable after knitting."
  }
];

export const productDrops = rawProductDrops.map((product) => ({
  ...product,
  url: withBase(`/products/${product.slug}`),
  gallery: [
    { src: product.primaryImage, alt: `${product.title} primary product view` },
    { src: product.hoverImage, alt: `${product.title} alternate product view` },
    { src: product.primaryImage, alt: `${product.title} sample side view` },
    { src: product.hoverImage, alt: `${product.title} detail view` }
  ]
}));

export type ProductDropWithUrl = (typeof productDrops)[number];
