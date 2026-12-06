import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { FutureServices, ProblemSection, ProcessSection, SolutionSection, SolutionsGrid, TrustSection, WhoWeHelp, WhyChooseUs } from "@/components/home/HomeSections";
import { ServicesStack } from "@/components/home/ServicesStack";
import { FeaturedCases } from "@/components/home/FeaturedCases";
import { WebsiteShowcase } from "@/components/home/WebsiteShowcase";
import { ProductsCarousel } from "@/components/home/ProductsCarousel";
import { HomeFaq } from "@/components/home/HomeFaq";
import { ConsultCta } from "@/components/home/ConsultCta";
import { getThemes } from "@/lib/cms";
import { getFeaturedProjects, getSiteSettings } from "@/lib/wordpress";

const defaultTitle = "Take Solution Today | HubSpot CRM Implementation, Automation & RevOps";
const defaultDescription =
  "We help businesses build, optimize, and automate their customer management and sales processes with HubSpot: CRM implementation, Sales and Marketing Hub, workflow automation, integrations and ongoing management.";

/** Title and description can be changed in WordPress → Settings → Company Details → Homepage. */
export async function generateMetadata(): Promise<Metadata> {
  const { home, seo } = await getSiteSettings();
  const title = home.title || defaultTitle;
  const description = home.description || defaultDescription;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: "/" },
    openGraph: { title, description, url: "/", ...(seo.image && { images: [seo.image] }) },
    twitter: { title, description, ...(seo.image && { images: [seo.image] }) },
  };
}

export const revalidate = 300;

/**
 * Homepage, in the section order of the "Take Solutions Today Website Content"
 * document: hero, trust, problem, solution, services, solutions, process, who we
 * help, why choose us, case studies, future services, FAQ, final CTA (footer is
 * in the layout). Website and theme work follow the case studies.
 */
export default async function Home() {
  const [cases, settings, themes] = await Promise.all([getFeaturedProjects(), getSiteSettings(), getThemes()]);
  return (
    <>
      <Hero label={settings.partnerLabel} lines={settings.home.heroLines} text={settings.home.heroText || undefined} />
      <TrustSection />
      <ProblemSection />
      <SolutionSection />
      <ServicesStack />
      <SolutionsGrid />
      <ProcessSection />
      <WhoWeHelp />
      <WhyChooseUs />
      <FeaturedCases cases={cases} />
      <WebsiteShowcase />
      <ProductsCarousel themes={themes} />
      <FutureServices />
      <HomeFaq items={settings.home.faqs} />
      <ConsultCta />
    </>
  );
}
