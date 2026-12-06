import Link from "next/link";
import { Check, Minus, ArrowRight } from "lucide-react";
import type { Service } from "@/content/services";
import type { Project } from "@/lib/wordpress";
import { ConsultCta } from "../home/ConsultCta";
import { WhyChooseUs } from "../home/HomeSections";
import { Eyebrow } from "../ui/Eyebrow";
import { Reveal } from "../ui/Reveal";
import { cn } from "../ui/cn";
import { CaseTile } from "./CaseTile";
import { Faq } from "./Faq";
import { ServiceHeroVisual } from "./HeroVisual";
import { PageHero } from "./PageHero";
import { RichContent } from "./RichContent";
import { SectionHeader } from "./SectionHeader";

/** Buttons whose label starts with "Book" go to the calendar; everything else to the project form. */
const ctaHref = (label: string, slug: string) => (/^book/i.test(label) ? "/schedule-meeting" : `/start-a-project?service=${slug}`);

/** Bullet list (items without a description). */
function Checklist({ items, dark }: { items: { title: string }[]; dark?: boolean }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {items.map((it, i) => (
        <Reveal as="li" key={it.title} delay={(i % 2) * 0.05} className={cn("flex gap-3 rounded-[16px] border p-5 text-[16px] leading-[1.5]", dark ? "border-white/10 bg-white/[0.04] text-white/85" : "border-line bg-white text-navy")}>
          <span className="mt-[2px] grid size-6 shrink-0 place-items-center rounded-full bg-brand text-white">
            <Check className="size-[14px]" strokeWidth={2.5} />
          </span>
          {it.title}
        </Reveal>
      ))}
    </ul>
  );
}

export function ServiceTemplate({ s, related }: { s: Service; related: Project[] }) {
  const c = s.copy ?? {};
  const heroCta = c.heroCta ?? "Get a quote";
  const problemsAreBullets = s.problems.length > 0 && s.problems.every((p) => !p.text);
  const startingAreBullets = s.starting.length > 0 && s.starting.every((p) => !p.text);
  return (
    <>
      <PageHero
        eyebrow={s.group === "hubspot" ? "HubSpot Services" : "Digital Services"}
        title={s.heroTitle}
        text={s.heroText}
        primary={{ label: heroCta, href: ctaHref(heroCta, s.slug) }}
        secondary={s.packages.length ? { label: c.packagesTitle ? "See engagement options" : "See packages", href: "#packages" } : ctaHref(heroCta, s.slug) === "/schedule-meeting" ? { label: "Contact our team", href: "/contact" } : { label: "Book a free consultation", href: "/schedule-meeting" }}
        visual={<ServiceHeroVisual icon={s.icon} label={s.name} image={s.image} imageAlt={s.imageAlt} />}
      />

      {/* Intro */}
      {s.intro.title && <section className="py-[80px]">
        <div className="container-narrow gutter grid gap-10 lg:grid-cols-[1fr_1fr]">
          <Reveal>
            <Eyebrow>Overview</Eyebrow>
            <h2 className="text-section-sm mt-4 text-navy">{s.intro.title}</h2>
          </Reveal>
          <Reveal delay={0.1} className="space-y-4">
            {s.intro.body.map((p) => (
              <p key={p} className="text-[18px] leading-[1.6] text-body">
                {p}
              </p>
            ))}
          </Reveal>
        </div>
      </section>}

      {/* In depth: long-form content written in the WordPress editor */}
      {s.html && (
        <section className="pb-[40px]">
          <div className="mx-auto max-w-[820px] px-5">
            <RichContent html={s.html} />
          </div>
        </section>
      )}

      {/* Problems */}
      {(s.problems.length > 0 || c.problemsText) && (
        <section className="py-[80px]">
          <div className="container-narrow gutter">
            {c.problemsTitle ? (
              <SectionHeader eyebrow="The challenge" title={c.problemsTitle} text={c.problemsText} />
            ) : (
              <SectionHeader eyebrow="The problem" title={`Why ${s.name}`} accent="Projects Stall" text="Most teams do not fail because of the software. They fail because of the four gaps below." />
            )}
            {problemsAreBullets ? (
              <div className="mx-auto mt-12 max-w-[920px]">
                <Checklist items={s.problems} />
              </div>
            ) : (
              s.problems.length > 0 && (
                <div className="mt-12 grid gap-4 md:grid-cols-2">
                  {s.problems.map((p, i) => (
                    <Reveal key={p.title} delay={(i % 2) * 0.08}>
                      <article className="group h-full rounded-[20px] border-[0.8px] border-line-2 bg-cloud p-8 transition-colors hover:bg-white">
                        <span className="font-display text-[56px] font-medium leading-none text-brand/15 transition-colors group-hover:text-brand">0{i + 1}</span>
                        <h3 className="mt-4 font-display text-[24px] font-medium text-navy">{p.title}</h3>
                        <p className="mt-3 text-[16px] leading-[1.6] text-body">{p.text}</p>
                      </article>
                    </Reveal>
                  ))}
                </div>
              )
            )}
            {c.problemsClosing && (
              <Reveal className="mx-auto mt-10 max-w-[720px] text-center">
                <p className="font-display text-[22px] font-medium leading-[1.35] text-navy">{c.problemsClosing}</p>
              </Reveal>
            )}
          </div>
        </section>
      )}

      {/* Starting points */}
      {startingAreBullets && (
        <section className="bg-navy py-[80px] text-white">
          <div className="container-narrow gutter grid gap-10 lg:grid-cols-[360px_1fr]">
            <SectionHeader dark align="left" eyebrow="Is it a fit?" title={c.startingTitle ?? "Who This Is For"} />
            <Checklist items={s.starting} dark />
          </div>
        </section>
      )}
      {/* Starting points */}
      {s.starting.length > 0 && !startingAreBullets && <section className="py-[80px]">
        <div className="container-narrow gutter">
          <SectionHeader eyebrow="Your situation" title="Where Are You" accent="Starting From?" />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {s.starting.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.06}>
                <article className="flex h-full flex-col rounded-[20px] bg-navy p-6 text-white">
                  <span className="grid size-10 place-items-center rounded-full bg-brand font-heading text-[15px]">{i + 1}</span>
                  <h3 className="mt-8 font-display text-[22px] font-medium leading-[1.15]">{p.title}</h3>
                  <p className="mt-3 text-[15px] leading-[1.55] text-white/75">{p.text}</p>
                  <Link href={`/start-a-project?service=${s.slug}`} className="mt-auto inline-flex items-center gap-2 pt-6 text-[14px] font-semibold text-white hover:text-brand-100">
                    This is us <ArrowRight className="size-4" />
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>}

      {/* Results */}
      {s.results.length > 0 && <section className="bg-cream-3 py-[80px]">
        <div className="container-narrow gutter">
          <SectionHeader eyebrow="Outcomes" title="What Results" accent="You Can Expect" />
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {s.results.map((r, i) => (
              <Reveal key={r.title} delay={(i % 2) * 0.08}>
                <article className="flex h-full gap-5 rounded-[20px] bg-white p-7 shadow-soft">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-brand-50 text-brand">
                    <Check className="size-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-[22px] font-medium text-navy">{r.title}</h3>
                    <p className="mt-2 text-[16px] leading-[1.55] text-body">{r.text}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>}

      {/* Types */}
      {s.types.length > 0 && <section className="bg-cream-3 pb-[80px]">
        <div className="container-narrow gutter">
          {c.typesTitle ? (
            <SectionHeader eyebrow="What we deliver" title={c.typesTitle} text={c.typesText} />
          ) : (
            <SectionHeader eyebrow="What we deliver" title={`Types of ${s.name}`} accent="Services We Offer" />
          )}
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {s.types.map((t, i) => (
              <Reveal key={t.title} delay={(i % 3) * 0.06}>
                <article className="group h-full rounded-[20px] border-[0.8px] border-line bg-white p-7 transition-colors duration-300 hover:border-brand/40">
                  <span className="block h-[3px] w-10 rounded-full bg-brand transition-[width] duration-500 group-hover:w-20" />
                  <h3 className="mt-5 font-display text-[22px] font-medium text-navy">{t.title}</h3>
                  {t.text && <p className="mt-2 text-[15px] leading-[1.55] text-body">{t.text}</p>}
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>}

      {/* Comparison */}
      {s.comparison.rows.length > 0 && <section className="py-[80px]">
        <div className="container-narrow gutter">
          <SectionHeader eyebrow="Comparison" title="Typical Approach vs" accent="Take Solution Today" />
          <Reveal className="mt-12 overflow-x-auto rounded-[20px] border-[0.8px] border-line">
            <table className="w-full min-w-[640px] text-left">
              <thead>
                <tr className="bg-cloud">
                  <th scope="col" className="px-6 py-5 text-[14px] font-medium text-muted">
                    Area
                  </th>
                  <th scope="col" className="px-6 py-5 text-[14px] font-medium text-muted">
                    Typical approach
                  </th>
                  <th scope="col" className="bg-navy px-6 py-5 text-[14px] font-medium text-white">
                    Take Solution Today
                  </th>
                </tr>
              </thead>
              <tbody>
                {s.comparison.rows.map(([a, b, c]) => (
                  <tr key={a} className="border-t border-line">
                    <th scope="row" className="px-6 py-5 font-heading text-[16px] font-medium text-navy">
                      {a}
                    </th>
                    <td className="px-6 py-5 text-[15px] text-body">
                      <span className="flex items-center gap-2">
                        <Minus className="size-4 shrink-0 text-muted" />
                        {b}
                      </span>
                    </td>
                    <td className="bg-brand-50/60 px-6 py-5 text-[15px] font-medium text-navy">
                      <span className="flex items-center gap-2">
                        <Check className="size-4 shrink-0 text-brand" />
                        {c}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        </div>
      </section>}

      {/* Process */}
      {s.process.length > 0 && <section className="py-[80px]">
        <div className="container-narrow gutter grid gap-12 lg:grid-cols-[360px_1fr]">
          <div className="lg:sticky lg:top-[120px] lg:self-start">
            {c.processTitle ? (
              <SectionHeader align="left" eyebrow="Process" title={c.processTitle} />
            ) : (
              <SectionHeader align="left" eyebrow="Process" title={`Our ${s.name}`} accent="Process" text="Six stages, each with a clear output you sign off before we move on." />
            )}
          </div>
          <ol className="relative space-y-4 before:absolute before:bottom-6 before:left-[27px] before:top-6 before:w-px before:bg-line">
            {s.process.map((p, i) => (
              <Reveal as="li" key={p.title} delay={0.04 * i}>
                <div className="relative flex gap-6 rounded-[20px] border-[0.8px] border-line bg-white p-6">
                  <span className="relative z-10 grid size-[56px] shrink-0 place-items-center rounded-full bg-brand font-display text-[20px] font-medium text-white">{String(i + 1).padStart(2, "0")}</span>
                  <div className="self-center">
                    <h3 className={cn("font-display font-medium text-navy", p.title.length > 80 ? "text-[18px] leading-[1.5]" : "text-[22px]")}>{p.title}</h3>
                    {p.text && <p className="mt-2 text-[16px] leading-[1.55] text-body">{p.text}</p>}
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>}

      {/* Engagement options (no public prices: every project is quoted on scope) */}
      {s.packages.length > 0 && (
        <section id="packages" className="scroll-mt-24 bg-cloud py-[100px]">
          <div className="container-narrow gutter">
            <SectionHeader eyebrow="How we work together" title={c.packagesTitle ?? `${s.name}`} accent={c.packagesTitle ? undefined : "Engagement Options"} text="Pricing depends on the scope of work, complexity and ongoing support requirements. Contact us for a customized quotation." />
            <div className="mt-12 grid gap-5 lg:grid-cols-3">
              {s.packages.map((pk, i) => (
                <Reveal key={pk.name} delay={i * 0.08}>
                  <article className={cn("flex h-full flex-col rounded-[20px] border p-6", i === 1 ? "border-brand/40 bg-white shadow-card" : "border-line bg-white")}>
                    <span className="font-heading text-[13px] tabular-nums text-muted">{String(i + 1).padStart(2, "0")}</span>
                    <h3 className="mt-2 font-display text-[24px] font-medium text-navy">{pk.name}</h3>
                    {pk.timeline && <p className="mt-2 text-[15px] text-body">{pk.timeline}</p>}
                    <ul className="mt-5 space-y-4">
                      {pk.items.map((it) => (
                        <li key={it.title} className="flex gap-3">
                          <span className="mt-[2px] grid size-6 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-600">
                            <Check className="size-[14px]" strokeWidth={2.5} />
                          </span>
                          <div>
                            <p className={cn("leading-[1.45] text-navy", it.text ? "font-display text-[18px] font-medium" : "text-[15px]")}>{it.title}</p>
                            {it.text && <p className="mt-1 text-[15px] leading-[1.5] text-body">{it.text}</p>}
                          </div>
                        </li>
                      ))}
                    </ul>
                    <Link
                      href={`/start-a-project?service=${s.slug}&package=${encodeURIComponent(pk.name.toLowerCase())}`}
                      className={cn("mt-8 inline-flex h-[50px] items-center justify-center rounded-full text-[16px] font-medium transition-colors", i === 1 ? "bg-brand text-white hover:bg-brand-600" : "border border-navy/20 text-navy hover:border-brand hover:text-brand")}
                    >
                      Request a quote
                    </Link>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Featured works */}
      {related.length > 0 && <section className="bg-navy py-[90px]">
        <div className="container-narrow gutter">
          <SectionHeader dark eyebrow="Case studies" title="Our Featured" accent="Works" />
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {related.map((c, i) => (
              <Reveal key={c.slug} delay={i * 0.08}>
                <CaseTile c={c} i={i} dark />
              </Reveal>
            ))}
          </div>
        </div>
      </section>}

      <WhyChooseUs />

      {/* FAQ */}
      {s.faqs.length > 0 && <section className="bg-white py-[80px]">
        <div className="container-narrow gutter grid gap-10 lg:grid-cols-[360px_1fr]">
          <SectionHeader align="left" eyebrow="FAQ" title="Questions You" accent="Might Have" />
          <Faq items={s.faqs} />
        </div>
      </section>}

      {c.closingTitle ? (
        <ConsultCta heading={c.closingTitle} text={c.closingText} primary={{ label: c.closingCta ?? heroCta, href: ctaHref(c.closingCta ?? heroCta, s.slug) }} secondary={ctaHref(c.closingCta ?? heroCta, s.slug) === "/schedule-meeting" ? { label: "Contact our team", href: "/contact" } : { label: "Book a free consultation", href: "/schedule-meeting" }} />
      ) : (
        <ConsultCta title={["Start Your ", s.name, " with Us"]} />
      )}
    </>
  );
}
