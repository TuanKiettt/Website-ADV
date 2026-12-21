import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function Work() {
  return (
    <section
      id="work"
      className="relative mb-3 overflow-hidden rounded-[1.25rem] border border-[#ff5845]/20 bg-[#210b0a] p-[var(--gutter)] md:rounded-[1.625rem]"
    >
      {/* Intro */}
      <div className="mb-[1.625rem] flex flex-col items-start gap-6 md:mb-[2.375rem] md:grid md:grid-cols-12 md:items-end md:gap-x-3">
        <div className="inline-flex w-max max-w-full items-center gap-[0.4375rem] rounded-full border border-white/25 px-[0.6875rem] py-1.5 text-[0.625rem] font-normal tracking-[0.015em] text-[#ebdeda] md:col-span-full">
          <span className="h-[0.3125rem] w-[0.3125rem] rounded-full bg-[var(--red)]" />
          <span>02 / Featured work</span>
        </div>

        <h2 className="text-[clamp(2.875rem,6vw,5.875rem)] font-normal leading-[0.95] tracking-[-0.07em] text-[var(--paper)] md:col-span-8">
          What we have
          <br />
          <em className="ml-[18%] inline-block not-italic text-[#ff5147] md:ml-[22%]">
            done.
          </em>
        </h2>

        <div className="max-w-[15.625rem] self-end md:col-span-4 md:col-start-9 md:max-w-none md:pb-1">
          <p className="mb-3 text-[0.9375rem] leading-[1.4] tracking-[-0.025em] text-[#d3c3be] md:text-base">
            Explore our creative work and brand collaborations.
          </p>
          <Link
            href="#"
            className="inline-flex items-center gap-2 border-b border-white/30 py-2 text-sm text-[var(--paper)] transition-colors hover:text-[#ff8b80]"
          >
            <span>Original portfolio</span>
            <ArrowUpRight className="h-[1em] w-[1em]" strokeWidth={1.75} />
          </Link>
        </div>
      </div>

      {/* 2 Project Cards */}
      <div className="grid grid-cols-1 items-start gap-3 md:grid-cols-[1.4fr_1fr] md:gap-4">
        {/* Card 1: Sunplay */}
        <Link
          href="#"
          className="group block overflow-hidden rounded-[1.125rem] bg-[#130908] transition-transform duration-200 hover:-translate-y-1"
        >
          <div
            className="relative grid h-[13.75rem] place-items-center overflow-hidden md:h-[clamp(13.75rem,29vw,26.25rem)]"
            style={{
              background:
                "radial-gradient(ellipse at 62% 45%, #fff8b1 0%, #ffbd2d 49%, #df4116 85%)",
            }}
          >
            {/* Vòng tròn trang trí */}
            <span
              aria-hidden="true"
              className="absolute h-[16.25rem] w-[16.25rem] rounded-full border border-white/50"
            />
            <span
              aria-hidden="true"
              className="absolute h-[20rem] w-[20rem] rounded-full border border-white/50"
            />
            <strong className="relative z-10 -rotate-6 text-[clamp(2.5rem,5vw,4.625rem)] font-bold tracking-[-0.08em] text-[#ab1720]">
              Sunplay
            </strong>
          </div>

          <div className="flex items-center justify-between gap-2.5 p-4 md:px-5 md:py-[1.125rem]">
            <div>
              <strong className="block text-[1.3125rem] font-normal tracking-[-0.055em] text-[var(--paper)] md:text-[1.5625rem]">
                Sunplay Vietnam
              </strong>
              <small className="mt-1 block text-[0.6875rem] text-[#d6bbb5]">
                Social media / Fanpage development
              </small>
            </div>
            <span className="inline-grid h-[2.125rem] w-[2.125rem] shrink-0 place-items-center rounded-full border border-white/50 bg-[#140505]/40 transition-colors group-hover:bg-[#ff3535] group-hover:text-white">
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
            </span>
          </div>
        </Link>

        {/* Card 2: Explore more work */}
        <Link
          href="#"
          className="group ml-[12%] block overflow-hidden rounded-[1.125rem] bg-[#130908] transition-transform duration-200 hover:-translate-y-1 md:ml-0 md:mt-16"
        >
          <div className="relative h-[13.75rem] overflow-hidden bg-[#2b0909] md:h-[clamp(11.25rem,23vw,20.625rem)]">
            <Image
              src="/images/showcase2.png"
              alt="Explore more work"
              fill
              sizes="(max-width: 768px) 100vw, 40vw"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#090202]/55 to-transparent"
            />
          </div>

          <div className="flex items-center justify-between gap-2.5 p-4 md:px-5 md:py-[1.125rem]">
            <div>
              <strong className="block text-[1.3125rem] font-normal tracking-[-0.055em] text-[var(--paper)] md:text-[1.5625rem]">
                Explore more work
              </strong>
              <small className="mt-1 block text-[0.6875rem] text-[#d6bbb5]">
                ADV Digital / Original website
              </small>
            </div>
            <span className="inline-grid h-[2.125rem] w-[2.125rem] shrink-0 place-items-center rounded-full border border-white/50 bg-[#140505]/40 transition-colors group-hover:bg-[#ff3535] group-hover:text-white">
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
            </span>
          </div>
        </Link>
      </div>
    </section>
  );
}