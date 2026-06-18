export type ProofState = "verified" | "requestable" | "not_supplied" | "deferred";

export type BuyerType =
  | "cycling-brands"
  | "distributors-wholesalers"
  | "clubs-teams"
  | "events"
  | "oem-private-label";

export type AssetSlot = {
  id: string;
  alt: string;
  width: number;
  height: number;
  ratio: string;
  path: string;
  status: "placeholder" | "code-native" | "real";
  usage: string;
  authenticityBoundary: string;
};

export type ProductCategory = {
  slug: string;
  name: string;
  short: string;
  intendedUse: string;
  materialNotes: string;
  sizeRange: string;
  packaging: string;
  assetSlot: string;
  details: string[];
  proofNotes: string[];
};

export type Solution = {
  slug: BuyerType;
  title: string;
  summary: string;
  fit: string;
  rfqCue: string;
  assetSlot: string;
};

export type ProofDoc = {
  title: string;
  state: ProofState;
  approvedForPublicUse: boolean;
  category: string;
  publicSummary: string;
  documentPath?: string;
};

export type ResourceItem = {
  slug: string;
  title: string;
  summary: string;
  type: string;
  sections: Array<{ heading: string; body: string }>;
};
