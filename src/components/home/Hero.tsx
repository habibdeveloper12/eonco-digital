import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "../ui/Button";
import { Eyebrow } from "../ui/Eyebrow";
import { Reveal } from "../ui/Reveal";
import { SplitText } from "../ui/SplitText";
import { PipelineBoard } from "../visuals/PipelineBoard";

/** Server-rendered hero. Entrance is a short GSAP sequence (data-* + MotionRuntime). */
const defaultLines = ["Your CRM.", "Your Process.", "Your Growth."];
const defaultText = "We help businesses build, optimize, and automate their customer management and sales processes with HubSpot.";
const defaultText2 = "From CRM implementation to advanced automation, integrations, and ongoing management, we make your systems work smarter so your team can focus on what matters most.";
const focus = ["HubSpot CRM Implementation", "Sales Automation", "CRM Optimization"];

/** Headline lines and intro can be changed in WordPress → Settings → Company Details. The last line is shown in brand red. */
export function Hero({ label, lines = defaultLines, text = defaultText }: { label: string; lines?: string[]; text?: string }) {
  const headline = lines.length ? lines : defaultLines;
  return (
    <section className="relative overflow-hidden bg-cream-2">
      <div className="container-x gutter grid items-center gap-12 pb-16 pt-[112px] lg:min-h-[min(100svh,960px)] lg:grid-cols-[1fr_560px] lg:gap-10 lg:pb-12 lg:pt-[104px]">
        <div className="relative z-10">
          <Reveal on="load">
            <Eyebrow tone="glass">{label}</Eyebrow>
          </Reveal>

          <SplitText
            as="h1"
            on="load"
            delay={0.1}
            className="h-display mt-6 text-[44px] leading-[1] text-ink sm:text-[60px] xl:text-[72px]"
            lineClassName="pb-[0.06em]"
            lines={headline.map((l, i) => ({ text: l, accent: headline.length > 1 && i === headline.length - 1 }))}
          />

          <Reveal on="load" delay={0.5}>
            <p className="mt-6 max-w-[560px] text-[19px] leading-[1.55] text-navy">{text}</p>
            {text === defaultText && <p className="mt-3 max-w-[560px] text-[16px] leading-[1.6] text-body">{defaultText2}</p>}
          </Reveal>

          <Reveal on="load" delay={0.65} className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-8">
            <span className="hidden sm:block">
              <Button href="/schedule-meeting">Book a Free Consultation</Button>
            </span>
            {/* Mobile: full-width pill with arrow disc */}
            <Link href="/schedule-meeting" className="flex h-[60px] w-full items-center justify-between rounded-full bg-brand pl-6 pr-2 text-[18px] font-medium text-white active:scale-[0.99] sm:hidden">
              Book a Free Consultation
              <span className="grid size-[46px] place-items-center rounded-full bg-white text-navy">
                <ArrowRight className="size-5" />
              </span>
            </Link>
            <Link href="#services" className="group/cs inline-flex items-center gap-2 text-[17px] font-medium text-navy transition-colors hover:text-brand">
              Explore Our Services
              <ArrowRight className="size-4 transition-transform duration-200 group-hover/cs:translate-x-[3px]" />
            </Link>
          </Reveal>

          <Reveal on="load" delay={0.8}>
            <ul className="mt-10 flex flex-wrap gap-x-5 gap-y-2 border-t border-navy/10 pt-6 text-[14px] text-body" aria-label="Core services">
              {focus.map((f) => (
                <li key={f} className="flex items-center gap-2">
                  <span className="size-[6px] rounded-full bg-brand" />
                  {f}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal on="load" delay={0.3} y={40}>
          <PipelineBoard />
        </Reveal>
      </div>
    </section>
  );
}
