import Link from "next/link";
import { ArrowRight, CalendarDays, CheckCircle2, Clock, Video } from "lucide-react";
import { Button } from "../ui/Button";
import { Eyebrow } from "../ui/Eyebrow";
import { Reveal } from "../ui/Reveal";

const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];
const slots = ["9:30 am", "11:00 am", "2:00 pm", "3:30 pm"];

function BookingVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[420px]">
      <div className="relative rounded-[22px] bg-white p-5 shadow-[0_24px_48px_rgba(0,0,0,0.25)]">
        <div className="flex items-center gap-3">
          <span className="grid size-11 place-items-center rounded-full bg-brand text-white">
            <CalendarDays className="size-5" />
          </span>
          <div>
            <p className="font-heading text-[15px] font-semibold text-navy">HubSpot Strategy Call</p>
            <p className="flex items-center gap-3 text-[12px] text-muted">
              <span className="flex items-center gap-1">
                <Clock className="size-3" /> 30 min
              </span>
              <span className="flex items-center gap-1">
                <Video className="size-3" /> Video call
              </span>
            </p>
          </div>
        </div>
        <div className="mt-5 grid grid-cols-5 gap-2">
          {days.map((d, i) => (
            <div key={d} className={`rounded-[10px] py-2 text-center text-[12px] ${i === 2 ? "bg-brand text-white" : "bg-cloud text-navy"}`}>
              <p className="font-semibold">{d}</p>
              <p className="font-display text-[18px] font-medium">{12 + i}</p>
            </div>
          ))}
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2">
          {slots.map((s, i) => (
            <div key={s} className={`rounded-[10px] border py-2 text-center text-[13px] font-medium ${i === 1 ? "border-brand bg-brand-50 text-brand" : "border-line text-navy"}`}>
              {s}
            </div>
          ))}
        </div>
        <div className="mt-4 rounded-[12px] bg-navy py-3 text-center text-[14px] font-medium text-white">Confirm booking</div>
      </div>
    </div>
  );
}

type Cta = { label: string; href: string };

/**
 * Closing call to action. Defaults are the "Final CTA" section of the website
 * content document; service pages pass their own heading, text and button.
 * `title` highlights its middle part in brand red; `heading` is plain text.
 */
export function ConsultCta({
  title = ["Ready to ", "Make Your CRM", " Work Smarter?"],
  heading,
  text = "Let's build a system that helps your business manage customers, organize sales, automate operations, and move forward with confidence. Tell us where your business is today and what you want to improve. We'll help you identify the right next steps.",
  primary = { label: "Book a Free Consultation", href: "/schedule-meeting" },
  secondary = { label: "Contact Our Team", href: "/contact" },
}: {
  title?: [string, string, string];
  heading?: string;
  text?: string;
  primary?: Cta;
  secondary?: Cta | null;
}) {
  return (
    <section className="bg-cloud py-[54px]">
      <div className="container-narrow gutter">
        <div className="relative overflow-hidden rounded-[24px] bg-navy px-6 py-12 sm:px-[60px] lg:py-[92px]">
          <div className="relative grid items-center gap-12 lg:grid-cols-[1fr_440px]">
            <div>
              <Reveal>
                <Eyebrow tone="dark" dot={false} className="text-white">
                  Free consultation
                </Eyebrow>
              </Reveal>
              <Reveal delay={0.05}>
                <h2 className="mt-4 max-w-[460px] font-display text-[32px] font-medium leading-[1.08] text-white sm:text-[37.45px]">
                  {heading ?? (
                    <>
                      {title[0]}
                      <span className="text-brand">{title[1]}</span>
                      {title[2]}
                    </>
                  )}
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-5 max-w-[470px] text-[18px] leading-[1.5] text-white/85">{text}</p>
              </Reveal>
              <Reveal delay={0.15} className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
                <Button href={primary.href}>{primary.label}</Button>
                {secondary && (
                  <Link href={secondary.href} className="group/s inline-flex items-center gap-2 text-[17px] font-medium text-white transition-colors hover:text-brand-100">
                    {secondary.label}
                    <ArrowRight className="size-4 transition-transform duration-200 group-hover/s:translate-x-[3px]" />
                  </Link>
                )}
              </Reveal>
              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[15px] font-medium text-white/90">
                <span className="flex items-center gap-2">
                  <CheckCircle2 className="size-4 text-brand" /> No-obligation consultation
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle2 className="size-4 text-brand" /> Led by a HubSpot consultant
                </span>
              </div>
            </div>
            <Reveal delay={0.2}>
              <BookingVisual />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
