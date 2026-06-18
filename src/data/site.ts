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
