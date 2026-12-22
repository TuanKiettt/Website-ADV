import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function ContactCta() {
  return (
    <section
      id="contact"
      className="relative mb-2 flex min-w-0 flex-col items-start gap-4.5 overflow-hidden rounded-[1.25rem] border border-[#ff5845]/20 p-(--gutter) md:grid md:grid-cols-12 md:items-end md:gap-5 md:rounded-[1.625rem]"
      style={{
        background:
          "linear-gradient(125deg, #670707 0%, #c8100d 60%, #e82a22 100%)",
      }}
    >
      <div className="md:col-span-8">
        <div className="inline-flex w-max items-center gap-1.75 rounded-full border border-white/25 px-2.75 py-1.5 text-[0.625rem] text-[#ebdeda]">
          <span className="h-1.25 w-1.25 rounded-full bg-(--red)" />
          <span>06 / Let&apos;s talk</span>
        </div>

        <h2 className="mt-5 text-[clamp(2.75rem,5.3vw,4.875rem)] font-normal leading-[0.95] tracking-[-0.07em] text-(--paper) md:mt-6.5">
          Start your next
          <br />
          <em className="not-italic text-[#ffb2a6] md:pl-[9%]">
            digital project.
          </em>
        </h2>
      </div>

      <p className="max-w-[min(80%,16.25rem)] self-end text-[0.9375rem] leading-[1.4] text-[#fff1ed] md:col-span-4 md:col-start-9 md:self-auto">
        Have an idea, an event, or a challenge? Let&apos;s turn it into a
        remarkable digital experience.
      </p>

      <Link
        href="#"
        className="inline-flex items-center justify-center gap-2 self-end whitespace-nowrap rounded-full border border-(--paper) bg-(--paper) px-4.5 py-3 text-[0.8125rem] text-[#160909] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#ffb4af] hover:bg-[#ffb4af] md:col-span-4 md:col-start-9 md:justify-self-start"
      >
        <span>Get in touch</span>
        <ArrowUpRight className="h-[1em] w-[1em]" strokeWidth={1.75} />
      </Link>
    </section>
  );
}