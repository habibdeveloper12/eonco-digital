import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "../ui/cn";

/* Small helper for "Not sure which service…? Let's talk" style lines. */
export function TalkLine({ question, cta, href = "/schedule-meeting", dark }: { question: string; cta: string; href?: string; dark?: boolean }) {
  return (
    <p className={cn("flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[17px]", dark ? "text-white/80" : "text-body")}>
      <span aria-hidden className="flex gap-[3px]">
        <span className="h-[3px] w-4 rounded-full bg-brand/45" />
        <span className="h-[3px] w-4 rounded-full bg-brand" />
        <span className="h-[3px] w-4 rounded-full bg-brand/70" />
      </span>
      {question}
      <Link href={href} className={cn("group/t inline-flex items-center gap-1.5 font-medium transition-colors", dark ? "text-white hover:text-brand-100" : "text-navy hover:text-brand")}>
        {cta}
        <ArrowRight className="size-4 transition-transform duration-200 group-hover/t:translate-x-[3px]" />
      </Link>
    </p>
  );
}
