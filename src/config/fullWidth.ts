import type { FullWidthComponentConfig } from "@/types/fullWidth";

/** Full-width components placed between product rows. Order matters when two share a row. */
export const FULL_WIDTH_COMPONENTS: FullWidthComponentConfig[] = [
  {
    id: "header-all",
    variant: "sectionHeader",
    afterRows: 0,
    title: "Shop the collection",
    secondaryText: "Fresh picks across fashion, jewellery and electronics.",
  },
  {
    id: "promo-shopper-club",
    variant: "promoBanner",
    afterRows: 2,
    title: "Ready for the holidays?",
    secondaryText:
      "Register for our dope shopper club and receive 50% off all orders for life!",
    tertiaryText: "Membership is free. Offer applies to eligible items. Terms and conditions apply.",
    href: "#shopper-club",
    ctaLabel: "Join the club",
  },
  {
    id: "header-trending",
    variant: "sectionHeader",
    afterRows: 4,
    title: "Trending this week",
    secondaryText: "What everyone else is adding to their wishlist.",
  },
  {
    id: "promo-free-shipping",
    variant: "promoBanner",
    afterRows: 7,
    title: "Free shipping, no minimums",
    secondaryText: "Every order ships free until December 31.",
    tertiaryText: "Standard shipping only. Excludes oversized items.",
    href: "#free-shipping",
    ctaLabel: "Learn more",
    showAtEndIfUnreached: true,
  },
];
