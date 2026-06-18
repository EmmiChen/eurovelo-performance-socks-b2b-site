import type { BuyerType, ProofDoc, ProductCategory, Solution } from "./types";

export const buyerTypes: Array<{ slug: BuyerType; label: string; note: string }> = [
  { slug: "cycling-brands", label: "Cycling Brands", note: "Retail-ready custom socks for brand collections." },
  { slug: "distributors-wholesalers", label: "Distributors", note: "Wholesale supply for assortments and replenishment." },
  { slug: "clubs-teams", label: "Clubs & Teams", note: "Club colors, sizing, and member-order programs." },
  { slug: "events", label: "Events", note: "Race and event merchandise with deadline-aware RFQs." },
  { slug: "oem-private-label", label: "OEM / Private Label", note: "Packaged programs for label owners and sourcing teams." }
];

export const productCategories: ProductCategory[] = [
  {
    slug: "road-cycling-socks",
    name: "Road Cycling Socks",
    short: "Lightweight performance for premium road lines.",
    intendedUse: "Road, gran fondo, fast club riding",
    materialNotes: "Structure and fiber options confirmed per project",
    sizeRange: "EU/US sizing by project",
    packaging: "Retail sleeve or bulk pack",
    assetSlot: "category-road-cycling-sock",
    details: [
      "Road-oriented cuff height and knit direction can be scoped in RFQ.",
      "Material options are reviewed per request instead of published as verified performance claims.",
      "Packaging can be buyer-ready when retail presentation is part of the brief."
    ],
    proofNotes: ["Material sheets are requestable.", "Lab testing and certification evidence are not supplied for public use."]
  },
  {
    slug: "custom-team-socks",
    name: "Custom Team Socks",
    short: "Color-led socks for clubs, teams, and event programs.",
    intendedUse: "Teams, clubs, sponsorship packs",
    materialNotes: "Logo and color placement supported",
    sizeRange: "Sizes confirmed on RFQ",
    packaging: "Team pack / polybag / retail-ready",
    assetSlot: "category-team-custom-sock",
    details: [
      "Artwork can be ready, rough, or not started when the buyer opens RFQ.",
      "Color direction and logo placement are captured as scope inputs.",
      "Sizing spread can be estimated and refined during sample review."
    ],
    proofNotes: ["No real team logos or endorsements are shown.", "Color matching is a project review input, not a published guarantee."]
  },
  {
    slug: "oem-private-label",
    name: "OEM / Private Label",
    short: "Brand-ready programs for wholesale and retail buyers.",
    intendedUse: "Label owners, distributors, merch programs",
    materialNotes: "Packaging and label options by project",
    sizeRange: "Buyer-specific",
    packaging: "Private-label packaging logic",
    assetSlot: "category-oem-private-label",
    details: [
      "Private-label packaging needs are captured before production commitment.",
      "Buyer-owned labels, sleeves, and assortment logic can be scoped in RFQ.",
      "Repeat-program details are treated as planning inputs until verified."
    ],
    proofNotes: ["No fake packaging case studies are used.", "Capacity, lead time, and compliance documents remain requestable or deferred."]
  }
];

export const solutions: Solution[] = [
  {
    slug: "cycling-brands",
    title: "For Cycling Brands",
    summary: "Retail-minded custom sock programs with clear sizing, packaging, and brand presentation.",
    fit: "Best for line expansion and branded accessory programs.",
    rfqCue: "Share your collection direction and packaging needs.",
    assetSlot: "solutions-brand-buyer"
  },
  {
    slug: "distributors-wholesalers",
    title: "For Distributors & Wholesalers",
    summary: "Assortment-friendly supply logic for catalog buyers and resellers.",
    fit: "Best for bulk replenishment and channel breadth.",
    rfqCue: "Tell us your quantity range and assortment goal.",
    assetSlot: "solutions-distributor-buyer"
  },
  {
    slug: "clubs-teams",
    title: "For Clubs & Teams",
    summary: "Custom colors and member-order-friendly sizing for club programs.",
    fit: "Best for team kits and seasonal club drops.",
    rfqCue: "Add team colors and approximate order volume.",
    assetSlot: "solutions-club-team-buyer"
  },
  {
    slug: "events",
    title: "For Events",
    summary: "Merch-ready cycling socks for races, rides, and sponsor programs.",
    fit: "Best for event merchandise and milestone drops.",
    rfqCue: "Mention event date and the merch format you need.",
    assetSlot: "solutions-event-buyer"
  },
  {
    slug: "oem-private-label",
    title: "For OEM / Private Label",
    summary: "Label-owner workflows for product development, packaging, and repeat programs.",
    fit: "Best for sourcing teams and owned brands.",
    rfqCue: "Include artwork status and packaging preference.",
    assetSlot: "solutions-oem-private-label-buyer"
  }
];

export const proofDocs: ProofDoc[] = [
  {
    title: "Material specification sheet",
    state: "requestable",
    approvedForPublicUse: true,
    category: "Product",
    publicSummary: "Request in RFQ if you need documented material options."
  },
  {
    title: "Factory process overview",
    state: "not_supplied",
    approvedForPublicUse: true,
    category: "Manufacturing",
    publicSummary: "Not supplied yet. The site only shows process steps and checkpoint logic."
  },
  {
    title: "Certification pack",
    state: "deferred",
    approvedForPublicUse: false,
    category: "Proof",
    publicSummary: "Deferred until verified documents are available."
  },
  {
    title: "Sample approval record",
    state: "verified",
    approvedForPublicUse: false,
    category: "Proof",
    publicSummary: "Internal only until public-use approval exists."
  }
];
