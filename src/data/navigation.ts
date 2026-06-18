import { withBase } from "@/utils/paths";

export const mainNav = [
  { href: withBase("/products"), label: "Products" },
  { href: withBase("/solutions/cycling-brands"), label: "Solutions" },
  { href: withBase("/resources"), label: "Resources" },
  { href: withBase("/how-it-works"), label: "How It Works" },
  { href: withBase("/manufacturing-quality"), label: "Quality" },
  { href: withBase("/about"), label: "About" }
];
