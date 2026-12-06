import { homeFaqs as defaultFaqs } from "@/content/faq";
import { Faq } from "../pages/Faq";
import { JsonLd } from "../seo/JsonLd";
import { Eyebrow } from "../ui/Eyebrow";
import { Reveal } from "../ui/Reveal";
import { SplitText } from "../ui/SplitText";

/** Answer-first FAQ with FAQPage structured data (featured snippets and AI answers). */
/** Questions can be replaced in WordPress → Settings → Company Details → Homepage FAQ. */
export function HomeFaq({ items }: { items?: { q: string; a: string }[] }) {
  const homeFaqs = items?.length ? items : defaultFaqs;
  return (
    <section id="faq" className="scroll-mt-24 bg-white py-[88px] lg:py-[104px]">
      <div className="container-x gutter grid gap-10 lg:grid-cols-[400px_1fr] lg:gap-16">
        <div className="lg:sticky lg:top-[120px] lg:self-start">
          <Reveal>
            <Eyebrow>FAQ</Eyebrow>
          </Reveal>
          <SplitText className="text-section-sm mt-4 text-navy" lines={[{ text: "Frequently Asked" }, { text: "Questions", accent: true }]} />
          <Reveal delay={0.1}>
            <p className="mt-5 text-[17px] leading-[1.55] text-body">Straight answers about HubSpot, our services and how we work. Anything else, ask us on a free consultation call.</p>
          </Reveal>
        </div>
        <Reveal delay={0.1}>
          <Faq items={homeFaqs} />
        </Reveal>
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: homeFaqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }}
      />
    </section>
  );
}
