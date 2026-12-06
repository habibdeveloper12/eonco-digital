import { site } from "./site";
import { caseStudies } from "./caseStudies";
import { apps, industries as localIndustries, integrations, modules, posts as localPosts, themes as localThemes, type Industry, type Post, type Product } from "./misc";
import { services as localServices, type Service } from "./services";

export type MegaCard = { title: string; href: string; palette: readonly string[]; headline: string };
export type MegaPanel = {
  heading: string;
  cards?: MegaCard[];
  links?: { label: string; href: string }[];
  ctaText: string;
  ctaLabel: string;
  ctaHref: string;
};
export type MegaTab = { label: string; href: string; icon: string; panel: MegaPanel };
export type NavItem = { label: string; href?: string; groupLabel?: string; tabs?: MegaTab[] };

type CaseLike = { slug: string; title: string; palette: readonly string[]; headline: string; industry: string };

/** Everything the menus need. Comes from WordPress when connected (see src/lib/cms.ts). */
export type NavData = {
  services: Service[];
  industries: Industry[];
  themes: Product[];
  projects: CaseLike[];
  posts: Pick<Post, "slug" | "title" | "palette" | "category">[];
};

const localData: NavData = { services: localServices, industries: localIndustries, themes: localThemes, projects: caseStudies, posts: localPosts };

export function buildNavigation(d: NavData = localData): NavItem[] {
  const csCard = (c: CaseLike): MegaCard => ({ title: c.title, href: `/case-studies/${c.slug}`, palette: c.palette, headline: c.headline });
  const preferred = ["healthcare-patient-lifecycle", "resort-guest-experience", "dynamics-to-hubspot-migration"];
  const picked = preferred.map((s) => d.projects.find((c) => c.slug === s)).filter((c): c is CaseLike => Boolean(c));
  const defaultCards = (picked.length === 3 ? picked : d.projects.slice(0, 3)).map(csCard);
  const rotate = (i: number) => (d.projects.length ? [0, 1, 2].map((k) => d.projects[(i * 2 + k) % d.projects.length]).filter((c, k, a) => a.indexOf(c) === k).map(csCard) : []);
  const hubspot = d.services.filter((s) => s.group === "hubspot");
  const digital = d.services.filter((s) => s.group === "digital");
  const industryLinks = d.industries.map((i) => ({ label: i.name, href: `/industries/${i.slug}` }));

  return [
    {
      label: "HubSpot Services",
      groupLabel: "HubSpot Services",
      tabs: hubspot.map((s) => ({
        label: s.navLabel,
        href: `/${s.slug}`,
        icon: s.icon,
        panel:
          s.slug === "hubspot-integration"
            ? {
                heading: "HubSpot Integrations",
                links: integrations.map((i) => ({ label: i, href: "/hubspot-integration" })),
                ctaText: "Tired of switching between disconnected tools and manual data entry?",
                ctaLabel: "HubSpot Integrations",
                ctaHref: "/hubspot-integration",
              }
            : { heading: "Featured", cards: defaultCards, ctaText: s.blurb, ctaLabel: s.navLabel, ctaHref: `/${s.slug}` },
      })),
    },
    {
      label: "Digital Services",
      groupLabel: "Digital Services",
      tabs: digital.map((s, i) => ({
        label: s.navLabel,
        href: `/${s.slug}`,
        icon: s.icon,
        panel: {
          heading: s.name,
          cards: s.slug === "white-label-services" ? undefined : rotate(i),
          ctaText: s.blurb,
          ctaLabel: s.name,
          ctaHref: `/${s.slug}`,
        },
      })),
    },
    {
      label: "Products",
      groupLabel: "Products",
      tabs: [
        {
          label: "HubSpot Themes",
          href: "/hubspot-themes",
          icon: "Palette",
          panel: {
            heading: "HubSpot Themes",
            cards: d.themes.slice(0, 3).map((t) => ({ title: t.name, href: `/hubspot-themes/${t.slug}`, palette: t.palette, headline: t.headline })),
            ctaText: "Looking for a HubSpot theme that is fast, flexible and built to convert?",
            ctaLabel: "All Themes",
            ctaHref: "/hubspot-themes",
          },
        },
        {
          label: "HubSpot Modules",
          href: "/hubspot-modules",
          icon: "Blocks",
          panel: {
            heading: "HubSpot Modules",
            links: modules.map((m) => ({ label: m, href: "/hubspot-modules" })),
            ctaText: "Need reusable website components that make content updates easy?",
            ctaLabel: "All Modules",
            ctaHref: "/hubspot-modules",
          },
        },
        {
          label: "HubSpot Apps",
          href: "/hubspot-apps",
          icon: "AppWindow",
          panel: {
            heading: "HubSpot Apps",
            links: apps.map((a) => ({ label: a.name, href: "/hubspot-apps" })),
            ctaText: "Need HubSpot to do more than its out-of-the-box features allow?",
            ctaLabel: "HubSpot Apps",
            ctaHref: "/hubspot-apps",
          },
        },
      ],
    },
    {
      label: "Case Studies",
      groupLabel: "Industries",
      tabs: d.industries.map((ind) => {
        const list = d.projects.filter((c) => c.industry === ind.slug);
        return {
          label: ind.name,
          href: `/industries/${ind.slug}`,
          icon: ind.icon,
          panel: { heading: ind.name, cards: (list.length ? list : d.projects).slice(0, 3).map(csCard), ctaText: ind.blurb, ctaLabel: "All Case Studies", ctaHref: "/case-studies" },
        };
      }),
    },
    { label: "About", href: "/about" },
    {
      label: "Resources",
      groupLabel: "Resources",
      tabs: [
        {
          label: "HubSpot Industry",
          href: "/industries",
          icon: "Building2",
          panel: { heading: "HubSpot by Industry", links: industryLinks, ctaText: "See how HubSpot is set up for businesses like yours.", ctaLabel: "All Industries", ctaHref: "/industries" },
        },
        {
          label: "Blogs",
          href: "/blog",
          icon: "Newspaper",
          panel: {
            heading: "Featured",
            cards: d.posts.slice(0, 3).map((p) => ({ title: p.title, href: `/blog/${p.slug}`, palette: p.palette, headline: p.category })),
            ctaText: "Practical guides on HubSpot, RevOps and growth systems.",
            ctaLabel: "View All",
            ctaHref: "/blog",
          },
        },
      ],
    },
  ];
}

/** Built-in menu, used until WordPress data is passed in. */
export const navigation = buildNavigation();

export type FooterColumn = { title: string; links: { label: string; href: string }[]; extra?: { text: string; label: string; href: string } };

/**
 * Footer columns from the website content document: Services, Company,
 * Resources, Connect. (The industries argument is kept for the layout's call.)
 */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function buildFooterColumns(_industries: Pick<Industry, "slug" | "name">[] = localIndustries): FooterColumn[] {
  const linkedin = site.socials.find((x) => x.label === "LinkedIn")?.href ?? "https://www.linkedin.com/";
  return [
    {
      title: "Services",
      links: [
        { label: "HubSpot CRM Implementation", href: "/hubspot-crm-implementation" },
        { label: "HubSpot Sales Hub", href: "/hubspot-sales-hub-implementation" },
        { label: "HubSpot Marketing Hub", href: "/hubspot-marketing-hub-implementation" },
        { label: "Workflow Automation", href: "/hubspot-workflow-automation" },
        { label: "CRM Optimization", href: "/hubspot-crm-optimization" },
        { label: "Integration & Migration", href: "/hubspot-integration" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About Us", href: "/about" },
        { label: "Our Process", href: "/#process" },
        { label: "Case Studies", href: "/case-studies" },
        { label: "Contact Us", href: "/contact" },
      ],
    },
    {
      title: "Resources",
      links: [
        { label: "Blog", href: "/blog" },
        { label: "CRM Guides", href: "/blog" },
        { label: "FAQs", href: "/#faq" },
      ],
    },
    {
      title: "Connect",
      links: [
        { label: "LinkedIn", href: linkedin },
        { label: "Email", href: `mailto:${site.email}` },
        { label: "Book a Consultation", href: "/schedule-meeting" },
      ],
    },
  ];
}

export const footerColumns = buildFooterColumns();
