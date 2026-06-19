import { assetSlots } from "./assets";
import type { ResourceItem } from "./types";

export const getAsset = (id: string) => {
  const asset = assetSlots.find((item) => item.id === id);
  if (!asset) throw new Error(`Missing asset slot: ${id}`);
  return asset;
};

export const customizationOptions = [
  { label: "Artwork status", detail: "Upload ready files, rough concepts, or mark artwork as not ready." },
  { label: "Color direction", detail: "Share Pantone references, kit colors, or requestable matching notes." },
  { label: "Size and quantity", detail: "Estimate volume and size spread; uncertainty is allowed in RFQ." },
  { label: "Packaging", detail: "Retail sleeve, team pack, polybag, or buyer-specific private label path." },
  { label: "Proof needs", detail: "Request material sheets, process notes, or document review for your buying team." },
  { label: "Timeline", detail: "Share event dates, buying windows, and delivery goals early in the quote path." }
];

export const processSteps = [
  "RFQ intake",
  "Specification review",
  "Sample direction",
  "Buyer approval",
  "Production planning",
  "Quality checkpoint",
  "Packing review",
  "Shipping handoff"
];

export const faqs = [
  {
    question: "Can we request custom cycling socks before artwork is ready?",
    answer: "Yes. The RFQ supports uncertain artwork status and collects enough direction to start a scoped review."
  },
  {
    question: "Are lead times, capacity, certificates, or factory photos published?",
    answer: "Those details are confirmed during RFQ so the response can match your product, volume, destination, and documentation needs."
  },
  {
    question: "What buyers is the site built for?",
    answer: "Cycling brands, distributors, clubs and teams, event buyers, and OEM or private-label sourcing teams."
  },
  {
    question: "Does the RFQ send a production request?",
    answer: "It collects the information needed for review. Final pricing, timing, sampling, and production acceptance are confirmed after follow-up."
  }
];

export const resourceItems: ResourceItem[] = [
  {
    slug: "design-guide",
    title: "Design Guide",
    summary: "Logo placement, sock height sketches, color matching, file format rules, and design template notes.",
    type: "Design Guide",
    sections: [
      { heading: "Logo position", body: "Common positions include cuff, side leg, back calf, ankle, and foot. Choose based on sock height and how the product will be photographed or packed." },
      { heading: "Color match", body: "Share Pantone, kit colors, or brand color references early. Sampling is the safest way to confirm yarn, print, and screen color differences." },
      { heading: "File setup", body: "Vector AI, EPS, SVG, or high-resolution PNG files are preferred. Keep logos clean, readable, and separated from background mockups." }
    ]
  },
  {
    slug: "materials-guide",
    title: "Materials Guide",
    summary: "Cotton, nylon, merino, bamboo, and polyester options explained by performance, feel, and use case.",
    type: "Materials Guide",
    sections: [
      { heading: "Performance yarns", body: "Nylon and polyester blends are common for sports socks because they support shape retention, durability, and quicker drying." },
      { heading: "Natural feel", body: "Cotton, bamboo, and merino wool are useful when softness, warmth, odor control, or casual comfort matters more than race-day performance." },
      { heading: "Use case match", body: "Cycling, running, gift, retail, and private-label lines may need different yarn mixes. Confirm the channel before locking material." }
    ]
  },
  {
    slug: "size-fit-guide",
    title: "Size & Fit Guide",
    summary: "EU, US, and UK size logic plus no-show, ankle, crew, and knee-high sock height notes.",
    type: "Size & Fit Guide",
    sections: [
      { heading: "Size conversion", body: "Use EU, US, and UK references as a starting point, then confirm target market and buyer expectations before production." },
      { heading: "Sock height", body: "No-show, ankle, crew, and knee-high socks each change logo space, packaging look, and size grading." },
      { heading: "Age group", body: "Adult and children sizes should be scoped separately. Mixed-size team orders need a clear size spread before quote." }
    ]
  },
  {
    slug: "customization-options",
    title: "Customization Options",
    summary: "A quick view of cuff height, logo method, packaging type, hang tag style, and retail presentation options.",
    type: "Customization Options",
    sections: [
      { heading: "Sock body", body: "Adjust cuff height, yarn mix, compression feel, color blocking, and logo placement according to the program." },
      { heading: "Logo method", body: "Embroidery, jacquard, print, and heat transfer each behave differently. The best option depends on detail, texture, and budget." },
      { heading: "Packaging", body: "Retail sleeve, hang tag, belly band, polybag, gift box, or bulk pack can be scoped before sampling." }
    ]
  },
  {
    slug: "moq-pricing-guide",
    title: "MOQ & Pricing Guide",
    summary: "Order scale, sample fees, tier discounts, and the main details that change custom sock pricing.",
    type: "MOQ & Pricing Guide",
    sections: [
      { heading: "Order scale", body: "Pricing usually changes by quantity, artwork complexity, yarn selection, packaging, and number of SKUs." },
      { heading: "Sampling", body: "Sample cost and timing depend on technique, color count, packaging needs, and whether artwork is production-ready." },
      { heading: "Tier logic", body: "Larger orders can reduce unit cost, but mixed designs, special packaging, or urgent delivery may change the final quote." }
    ]
  },
  {
    slug: "rfq-checklist",
    title: "Cycling sock RFQ checklist",
    summary: "A buyer-ready list of the details that make a custom sock RFQ easier to scope.",
    type: "Checklist",
    sections: [
      { heading: "Buyer and market", body: "Prepare buyer type, destination market, organization name, and the intended sales or event channel." },
      { heading: "Product scope", body: "Share sock use case, estimated quantity range, size spread, packaging needs, and whether samples are required." },
      { heading: "Artwork and proof", body: "Attach artwork when available and request material sheets or proof documents without assuming they are publicly verified." }
    ]
  },
  {
    slug: "proof-states",
    title: "Quality documents guide",
    summary: "What buyers usually ask for when they need material, process, or certification documents.",
    type: "Trust",
    sections: [
      { heading: "Material and construction", body: "Ask for yarn, knit, cuff height, compression, and packaging details that matter to your sales channel." },
      { heading: "Testing and certification", body: "If your market requires specific documents, list them in RFQ so they can be reviewed early." },
      { heading: "Sample approval", body: "Use sampling to confirm feel, artwork, color direction, and packing before scaling the order." }
    ]
  },
  {
    slug: "packaging-brief",
    title: "Packaging brief starter",
    summary: "Retail sleeve, team pack, bulk, and private-label inputs to collect before sampling.",
    type: "Brief",
    sections: [
      { heading: "Presentation", body: "Decide whether the program needs retail sleeve, team pack, bulk pack, or private-label presentation." },
      { heading: "Artwork readiness", body: "Mark whether packaging artwork is final, draft, not started, or buyer-supplied later." },
      { heading: "Quote details", body: "Mention label placement, barcode needs, assortment logic, and any retailer-specific packing rules." }
    ]
  }
];
