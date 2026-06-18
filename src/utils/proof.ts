import type { ProofDoc, ProofState } from "@/data/types";

export function proofLabel(state: ProofState) {
  switch (state) {
    case "verified":
      return "Verified";
    case "requestable":
      return "Requestable";
    case "not_supplied":
      return "Not supplied";
    case "deferred":
      return "Deferred";
  }
}

export function visibleProofDocs(items: ProofDoc[]) {
  return items.filter((item) => item.state !== "deferred" || item.approvedForPublicUse);
}
