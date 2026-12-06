/**
 * Global site settings for Take Solution Today.
 *
 * Anything wrapped in [square brackets] is a placeholder that must be
 * replaced with real business details before launch.
 */
export const site = {
  name: "Take Solution Today",
  shortName: "Take Solution Today",
  // The live site is served on www (the bare domain redirects there), so
  // canonicals and the sitemap must use www too. No trailing slash.
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://takesolutiontoday.com").replace(/\/+$/, ""),
  tagline: "Smarter CRM systems for growing businesses.",
  description:
    "Take Solution Today helps businesses build, optimize, and automate their customer management and sales processes with HubSpot: CRM implementation, Sales and Marketing Hub, workflow automation, integrations, migrations and ongoing management.",
  email: "hello@takesolutiontoday.com",
  meetingsUrl: process.env.NEXT_PUBLIC_HUBSPOT_MEETINGS_URL || "https://meetings-na2.hubspot.com/habibur-rahman",
  // HubSpot account (the portal ID is public: it is in the tracking script URL).
  hubspot: {
    portalId: (process.env.HUBSPOT_PORTAL_ID || "243233455").trim(),
    // Data-centre region from the embed code host: js-na2.hs-scripts.com → "na2".
    region: (process.env.HUBSPOT_REGION || "na2").trim(),
  },
  // Partner tier: set this to your real HubSpot partner tier before launch.
  partnerLabel: "HubSpot CRM & revenue operations",
  reviewSummary: { rating: 5, count: "[N]", platform: "HubSpot" },
  offices: [
    { region: "Head Office", lines: ["[Street address]", "[City, Postcode]"], phone: "[+00 000 000 000]" },
    { region: "Sales Office", lines: ["[Street address]", "[City, Postcode]"], phone: "[+00 000 000 000]" },
    { region: "Delivery Centre", lines: ["[Street address]", "[City, Postcode]"], phone: "[+00 000 000 000]" },
  ],
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/" },
    { label: "Facebook", href: "https://www.facebook.com/" },
    { label: "Instagram", href: "https://www.instagram.com/" },
  ],
  reviewPlatforms: [
    { name: "HubSpot", note: "Partner directory reviews", href: "https://ecosystem.hubspot.com/marketplace/solutions" },
    { name: "Clutch", note: "Verified client reviews", href: "https://clutch.co/" },
    { name: "Google", note: "Business profile reviews", href: "https://www.google.com/business/" },
  ],
} as const;

export type Site = typeof site;
