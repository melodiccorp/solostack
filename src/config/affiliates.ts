export const SITE_CONFIG = {
  name: "SoloStack",
  title: "SoloStack — Curated SaaS Stack Directory for Creators & Solopreneurs",
  description:
    "Discover, compare, and calculate the cost of the best SaaS tools for solopreneurs, newsletter creators, and indie founders.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://solostackhub.xyz",
  contactEmail: "hello@solostack.io",
};

/**
 * MONETIZATION CONFIG (Edit this file to insert your real checkout & affiliate links)
 *
 * 1. Replace CHECKOUT_LINKS with your Lemon Squeezy or Gumroad checkout URLs.
 * 2. Replace AFFILIATE_LINKS with your personal ?ref= / PartnerStack / Impact URLs.
 */
export const CHECKOUT_LINKS = {
  featuredListing: "https://melodicwave857.gumroad.com/l/wfwdvc", // $29 Featured Listing Gumroad URL
  categorySponsor: "https://melodicwave857.gumroad.com/l/cjdusq", // $59 Category Sponsor Gumroad URL
  digitalProduct: "https://melodicwave857.gumroad.com/l/llodzy", // $15 Lean Solopreneur Stack OS Gumroad URL
};

export const AFFILIATE_LINKS: Record<string, string> = {
  // Replace the URLs below with your actual affiliate tracking links once approved:
  "systeme-io": "https://systeme.io/?sa=sa02888292410e869c122605f01987b05fea3184b7",
  kit: "https://kit.com/?utm_source=solostack",
  beehiiv: "https://www.beehiiv.com/?utm_source=solostack",
  activecampaign: "https://www.activecampaign.com/?utm_source=solostack",
  ghost: "https://ghost.org/?utm_source=solostack",
  webflow: "https://webflow.com/?utm_source=solostack",
  framer: "https://www.framer.com/?utm_source=solostack",
  carrd: "https://carrd.co/?utm_source=solostack",
  "lemon-squeezy": "https://www.lemonsqueezy.com/?utm_source=solostack",
  gumroad: "https://gumroad.com/?utm_source=solostack",
  paddle: "https://www.paddle.com/?utm_source=solostack",
  shopify: "https://www.shopify.com/?utm_source=solostack",
  payhip: "https://payhip.com/?utm_source=solostack",
  whop: "https://whop.com/?utm_source=solostack",
  teachable: "https://teachable.com/?utm_source=solostack",
  circle: "https://circle.so/?utm_source=solostack",
  podia: "https://www.podia.com/?utm_source=solostack",
  skool: "https://www.skool.com/?utm_source=solostack",
  kajabi: "https://kajabi.com/?utm_source=solostack",
  make: "https://www.make.com/?utm_source=solostack",
  zapier: "https://zapier.com/?utm_source=solostack",
  n8n: "https://n8n.io/?utm_source=solostack",
  plausible: "https://plausible.io/?utm_source=solostack",
  notion: "https://www.notion.so/?utm_source=solostack",
  tally: "https://tally.so/?utm_source=solostack",
  "cal-com": "https://cal.com/?utm_source=solostack",
  elevenlabs: "https://elevenlabs.io/?utm_source=solostack",
};

export function getToolOutboundUrl(slug: string, fallbackUrl: string): string {
  return AFFILIATE_LINKS[slug] || fallbackUrl;
}
