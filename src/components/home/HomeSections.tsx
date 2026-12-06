import { Check } from "lucide-react";
import { futureServices, problem, process, solution, solutions, trust, whoWeHelp, whyChooseUs } from "@/content/home";
import { Button } from "../ui/Button";
import { Eyebrow } from "../ui/Eyebrow";
import { Icon } from "../ui/Icon";
import { Reveal } from "../ui/Reveal";
import { SplitText } from "../ui/SplitText";
import { cn } from "../ui/cn";

/**
 * Homepage sections from the website content document (copy in
 * content/home.ts). Server components; scroll motion comes from the GSAP
 * runtime via <Reveal> and <SplitText>.
 */

/* 2. Trust & expertise ------------------------------------------------ */
export function TrustSection() {
  return (
    <section className="bg-white py-[88px]">
      <div className="container-x gutter grid items-center gap-10 lg:grid-cols-[1fr_480px] lg:gap-16">
        <div>
          <Reveal>
            <Eyebrow>Why it matters</Eyebrow>
          </Reveal>
          <SplitText className="text-section mt-4 text-navy" lines={[{ text: "A Better Way to" }, { text: "Manage Your Business", accent: true }]} />
          <Reveal delay={0.1} className="mt-6 max-w-[560px] space-y-3">
            {trust.text.map((t, i) => (
              <p key={t} className={i === 0 ? "text-[20px] leading-[1.5] text-navy" : "text-[17px] leading-[1.6] text-body"}>
                {t}
              </p>
            ))}
          </Reveal>
        </div>
        <Reveal delay={0.1}>
          <ul className="divide-y divide-line rounded-[20px] border border-line bg-cloud p-2">
            {trust.points.map((pt) => (
              <li key={pt.label} className="flex items-center gap-4 rounded-[14px] px-4 py-4 transition-colors hover:bg-white">
                <span className="grid size-10 shrink-0 place-items-center rounded-[10px] bg-white text-brand-600 ring-1 ring-line">
                  <Icon name={pt.icon} className="size-[18px]" strokeWidth={1.75} />
                </span>
                <span className="font-heading text-[17px] font-medium text-navy">{pt.label}</span>
                <Check className="ml-auto size-4 text-brand-600" strokeWidth={2.5} />
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

/* 3. Problem ----------------------------------------------------------- */
export function ProblemSection() {
  return (
    <section className="bg-cream-2 py-[96px]">
      <div className="container-x gutter">
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-10">
          <div>
            <Reveal>
              <Eyebrow>The challenge</Eyebrow>
            </Reveal>
            <SplitText className="text-section-sm mt-4 text-navy" lines={[{ text: "Growing Your Business Shouldn't" }, { text: "Mean Growing Your Workload.", accent: true }]} />
          </div>
          <Reveal delay={0.1} className="space-y-3 lg:pb-2">
            {problem.text.map((t) => (
              <p key={t} className="text-[17px] leading-[1.6] text-body">
                {t}
              </p>
            ))}
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {problem.items.map((it, i) => (
            <Reveal key={it.title} delay={i * 0.06} className="h-full">
              <article className="group flex h-full flex-col rounded-[18px] border border-line bg-white p-6 transition-colors duration-300 hover:border-brand/30">
                <span className="grid size-11 place-items-center rounded-[12px] bg-brand-50 text-brand-600 transition-colors duration-300 group-hover:bg-brand group-hover:text-white">
                  <Icon name={it.icon} className="size-5" strokeWidth={1.75} />
                </span>
                <h3 className="mt-8 font-heading text-[19px] font-medium leading-[1.25] text-navy">{it.title}</h3>
                <p className="mt-3 text-[15px] leading-[1.6] text-body">{it.text}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-14 text-center">
          <p className="font-display text-[26px] font-medium leading-[1.25] text-body sm:text-[32px]">{problem.closing[0]}</p>
          <p className="font-display text-[26px] font-medium leading-[1.25] text-brand sm:text-[32px]">{problem.closing[1]}</p>
        </Reveal>
      </div>
    </section>
  );
}

/* 4. Solution ---------------------------------------------------------- */
export function SolutionSection() {
  return (
    <section className="bg-navy py-[96px] text-white">
      <div className="container-x gutter grid items-center gap-12 lg:grid-cols-[1fr_460px] lg:gap-16">
        <div>
          <Reveal>
            <Eyebrow tone="dark">Our approach</Eyebrow>
          </Reveal>
          <SplitText className="text-section-sm mt-4 text-white" lines={[{ text: "Turn HubSpot Into a System" }, { text: "That Works for Your Business.", accent: true }]} />
          <Reveal delay={0.1} className="mt-6 max-w-[580px] space-y-3">
            {solution.text.map((t, i) => (
              <p key={t} className={cn("leading-[1.6]", i === 2 ? "text-[19px] font-medium text-white" : "text-[17px] text-white/70")}>
                {t}
              </p>
            ))}
          </Reveal>
          <Reveal delay={0.15} className="mt-9">
            <Button href="/schedule-meeting" variant="light">
              {solution.cta}
            </Button>
          </Reveal>
        </div>
        {/* Understand → structure → automate → adopt, drawn as pipeline stages */}
        <Reveal delay={0.1}>
          <ol className="space-y-3">
            {solution.pillars.map((p, i) => (
              <li key={p.title} className="grid grid-cols-[96px_1fr] items-center gap-5 rounded-[16px] border border-white/10 bg-white/[0.03] p-5">
                <div className="h-[6px] rounded-full bg-brand" style={{ width: `${40 + i * 20}%`, opacity: 0.45 + i * 0.18 }} />
                <div>
                  <p className="font-heading text-[17px] font-medium">{p.title}</p>
                  <p className="text-[14px] leading-[1.5] text-white/60">{p.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}

/* 6. Solutions --------------------------------------------------------- */
export function SolutionsGrid() {
  return (
    <section className="bg-navy py-[96px] text-white">
      <div className="container-x gutter">
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-10">
          <div>
            <Reveal>
              <Eyebrow tone="dark">Solutions</Eyebrow>
            </Reveal>
            <SplitText className="text-section-sm mt-4 text-white" lines={[{ text: solutions.title[0] }, { text: solutions.title[1], accent: true }]} />
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-[520px] text-[17px] leading-[1.6] text-white/70 lg:ml-auto">{solutions.text}</p>
          </Reveal>
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {solutions.items.map((it, i) => (
            <Reveal key={it.title} delay={(i % 3) * 0.06} className="h-full">
              <article className="flex h-full flex-col rounded-[16px] border border-white/10 bg-white/[0.03] p-6 transition-colors duration-300 hover:border-white/20 hover:bg-white/[0.06]">
                <div className="flex items-center justify-between">
                  <span className="grid size-10 place-items-center rounded-[10px] bg-white/[0.07] text-white/85">
                    <Icon name={it.icon} className="size-[18px]" strokeWidth={1.5} />
                  </span>
                  <span className="font-heading text-[13px] tabular-nums text-white/35">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="mt-8 font-heading text-[19px] font-medium leading-[1.25]">{it.title}</h3>
                <p className="mt-2 text-[15px] leading-[1.6] text-white/65">{it.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 7. How we work ------------------------------------------------------- */
export function ProcessSection() {
  return (
    <section id="process" className="scroll-mt-24 bg-white py-[96px]">
      <div className="container-x gutter">
        <div className="mx-auto max-w-[720px] text-center">
          <Reveal>
            <Eyebrow>How we work</Eyebrow>
          </Reveal>
          <SplitText className="text-section-sm mt-4 text-navy" lines={[{ text: process.title[0] }, { text: process.title[1], accent: true }]} />
          <Reveal delay={0.1}>
            <p className="mt-5 text-[17px] leading-[1.6] text-body">{process.text}</p>
          </Reveal>
        </div>
        <ol className="relative mt-14 grid gap-4 lg:grid-cols-5 lg:gap-5">
          {/* Connecting line behind the step markers (desktop) */}
          <span aria-hidden className="absolute left-[10%] right-[10%] top-[27px] hidden h-px bg-line lg:block" />
          {process.steps.map((st, i) => (
            <Reveal as="li" key={st.title} delay={i * 0.07} className="relative flex gap-5 lg:flex-col lg:items-center lg:gap-0 lg:text-center">
              <span className="relative z-10 grid size-[54px] shrink-0 place-items-center rounded-full border border-line bg-white font-heading text-[15px] font-medium tabular-nums text-navy shadow-card">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="lg:mt-6">
                <h3 className="font-heading text-[19px] font-medium text-navy">{st.title}</h3>
                <p className="mt-2 text-[15px] leading-[1.6] text-body">{st.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* 8. Who we help ------------------------------------------------------- */
export function WhoWeHelp() {
  return (
    <section className="bg-cloud py-[96px]">
      <div className="container-x gutter">
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-10">
          <div>
            <Reveal>
              <Eyebrow>Who we help</Eyebrow>
            </Reveal>
            <SplitText className="text-section-sm mt-4 text-navy" lines={[{ text: whoWeHelp.title[0] }, { text: whoWeHelp.title[1], accent: true }]} />
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-[520px] text-[17px] leading-[1.6] text-body lg:ml-auto">{whoWeHelp.text}</p>
          </Reveal>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {whoWeHelp.items.map((it, i) => (
            <Reveal key={it.title} delay={(i % 3) * 0.06} className="h-full">
              <article className="flex h-full gap-4 rounded-[16px] border border-line bg-white p-6">
                <span className="grid size-11 shrink-0 place-items-center rounded-[12px] bg-brand-50 text-brand-600">
                  <Icon name={it.icon} className="size-5" strokeWidth={1.75} />
                </span>
                <div>
                  <h3 className="font-heading text-[18px] font-medium leading-[1.3] text-navy">{it.title}</h3>
                  <p className="mt-2 text-[15px] leading-[1.6] text-body">{it.text}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 9. Why choose us ----------------------------------------------------- */
export function WhyChooseUs() {
  return (
    <section className="bg-white py-[96px]">
      <div className="container-x gutter grid gap-10 lg:grid-cols-[420px_1fr] lg:gap-16">
        <div className="lg:sticky lg:top-[120px] lg:self-start">
          <Reveal>
            <Eyebrow>{whyChooseUs.eyebrow}</Eyebrow>
          </Reveal>
          <SplitText className="text-section-sm mt-4 text-navy" lines={whyChooseUs.title.map((t, i) => ({ text: t, accent: i > 0 }))} />
          <Reveal delay={0.1}>
            <p className="mt-5 text-[17px] leading-[1.6] text-body">{whyChooseUs.text}</p>
          </Reveal>
          <Reveal delay={0.15} className="mt-8">
            <Button href="/schedule-meeting">Book a Free Consultation</Button>
          </Reveal>
        </div>
        <ol className="divide-y divide-line border-y border-line">
          {whyChooseUs.items.map((it, i) => (
            <Reveal as="li" key={it.title} delay={i * 0.05} className="group grid grid-cols-[56px_1fr] gap-4 py-7">
              <span className="font-display text-[28px] font-medium leading-none tabular-nums text-brand/30 transition-colors duration-300 group-hover:text-brand">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="font-heading text-[21px] font-medium text-navy">{it.title}</h3>
                <p className="mt-2 max-w-[560px] text-[16px] leading-[1.6] text-body">{it.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* 11. Future services -------------------------------------------------- */
export function FutureServices() {
  return (
    <section className="bg-cream-2 py-[96px]">
      <div className="container-x gutter grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-16">
        <div>
          <Reveal>
            <Eyebrow>What's next</Eyebrow>
          </Reveal>
          <SplitText className="text-section-sm mt-4 text-navy" lines={[{ text: futureServices.title[0] }, { text: futureServices.title[1], accent: true }]} />
          <Reveal delay={0.1}>
            <p className="mt-5 max-w-[520px] text-[17px] leading-[1.6] text-body">{futureServices.text}</p>
            <p className="mt-4 text-[14px] text-muted">{futureServices.note}</p>
          </Reveal>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {futureServices.items.map((it, i) => (
            <Reveal key={it.title} delay={i * 0.08} className="h-full">
              <article className="flex h-full flex-col rounded-[18px] border border-dashed border-line-2 bg-white/70 p-6">
                <div className="flex items-center justify-between">
                  <span className="grid size-11 place-items-center rounded-[12px] bg-mist text-subtle">
                    <Icon name={it.icon} className="size-5" strokeWidth={1.75} />
                  </span>
                  <span className="rounded-full border border-line bg-white px-2.5 py-1 text-[12px] text-body">Coming soon</span>
                </div>
                <h3 className="mt-8 font-heading text-[19px] font-medium text-navy">{it.title}</h3>
                <p className="mt-2 text-[15px] leading-[1.6] text-body">{it.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
