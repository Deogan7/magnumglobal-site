export const categories = [
  {
    title: "Graded Clothing",
    description:
      "Clothing sorted by category, quality, and condition, packed in export-ready bales.",
    image: "/images/supply/gradedclothes.png",
  },
  {
    title: "Credential Clothing",
    description:
      "Original, unsorted clothing loads preserved in original packaging.",
    image: "/images/supply/credentials.png",
  },
  {
    title: "Mixed Textile Bales",
    description:
      "Bulk mixed garments from secondhand inventories ready for redistribution.",
    image: "/images/supply/mixedtextilebale.png",
  },
  {
    title: "Used Shoes",
    description:
      "Bulk used shoes grouped by quality: paired, institutional, and single lots.",
    image: "/images/supply/shoes.png",
  },
  {
    title: "Vintage & Premium Lots",
    description:
      "Curated vintage apparel and higher-grade garments for specialty markets.",
    image: "/images/supply/vintage.png",
  },
  {
    title: "Bric Brac",
    description:
      "Bulk miscellaneous household goods including small electronics, kitchenware, plastic items, glassware, and assorted home products packed for export.",
    image: "/images/supply/bric-brac.jpg",
  },
  {
    title: "Hard Toys",
    description:
      "Pre-owned durable toys made primarily from plastic or rigid materials, packed in bulk containers for wholesale redistribution.",
    image: "/images/supply/hard-toys.jpg",
  },
  {
    title: "Soft Toys",
    description:
      "Pre-owned plush and fabric-based toys packed in bulk for secondary markets and resale channels.",
    image: "/images/supply/soft-toys.jpg",
  },
  {
    title: "Linens",
    description:
      "Bulk household textiles including bed sheets, blankets, pillowcases, towels, tablecloths, and curtains prepared for export distribution.",
    image: "/images/supply/household-linens.jpg",
  },
];

/** Fired by "Add to quote" buttons; the contact form listens for it. */
export const INTEREST_EVENT = "mg:interest";

export function addToQuote(title: string) {
  window.dispatchEvent(new CustomEvent(INTEREST_EVENT, { detail: title }));
  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
}
