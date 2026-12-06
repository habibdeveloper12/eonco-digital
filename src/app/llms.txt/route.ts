import { homeFaqs as defaultFaqs } from "@/content/faq";
import { site } from "@/content/site";
import { getIndustries, getServices } from "@/lib/cms";
import { getPosts, getProjects, getSiteSettings } from "@/lib/wordpress";

export const revalidate = 3600;

/**
 * /llms.txt: a plain-Markdown summary of the business for AI assistants and
 * answer engines (ChatGPT, Perplexity, Claude, Google AI Overviews).
 * Generated from the same data as the site, so it never goes stale.
 */
export async function GET() {
  const [settings, allProjects, allPosts, allServices, allIndustries] = await Promise.all([getSiteSettings(), getProjects(), getPosts(), getServices(), getIndustries()]);
  // Items set to "Hide from search engines" in WordPress are left out.
  const projects = allProjects.filter((c) => !c.seo?.noindex);
  const posts = allPosts.filter((p) => !p.seo?.noindex);
  const services = allServices.filter((s) => !s.seo?.noindex);
  const industries = allIndustries.filter((i) => !i.seo?.noindex);
  const homeFaqs = settings.home.faqs?.length ? settings.home.faqs : defaultFaqs;

  const body = `# ${site.name}

> ${site.description}

${site.name} is a HubSpot-focused growth agency helping businesses build, optimize, and automate their customer management and sales processes with HubSpot, supporting businesses across the USA, UK, Canada, and Australia through remote collaboration. Pricing depends on scope and is quoted per project.

- Website: ${site.url}
- Email: ${settings.email}${settings.phone ? `\n- Phone: ${settings.phone}` : ""}
- Book a call: ${site.url}/schedule-meeting
- Start a project: ${site.url}/start-a-project

## Services

${services.map((s) => `- [${s.name}](${site.url}/${s.slug}): ${s.blurb}`).join("\n")}

## Industries

${industries.map((i) => `- [${i.name}](${site.url}/industries/${i.slug}): ${i.blurb}`).join("\n")}

## Case studies

${projects.map((c) => `- [${c.title}](${site.url}/case-studies/${c.slug}): ${c.summary}`).join("\n")}

## Articles

${posts.map((p) => `- [${p.title}](${site.url}/blog/${p.slug}): ${p.excerpt}`).join("\n")}

## Frequently asked questions

${homeFaqs.map((f) => `### ${f.q}\n\n${f.a}`).join("\n\n")}
`;

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
