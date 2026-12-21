"use client";

import { HERO_SLIDES } from "@/data/heroSlides";
import { useAppDispatch, useAppSelector } from "@/store/hook";
import { nextHeroSlide, prevHeroSlide } from "@/store/slices/uiSlice";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const Hero = () => {
  const dispatch = useAppDispatch();
  const slideIndex = useAppSelector((state) => state.ui.heroSlideIndex);
  return (
    <section aria-labelledby="hero-title" className="relative mb-3 min-h-[clamp(36.25rem,60vw,40rem)] overflow-hidden rounded-[1.625rem] border border-[#ff58452a] bg-[#220707] px-(--gutter) pt-(--gutter) pb-24 max-[47.5rem]:min-h-[37.5rem] max-[47.5rem]:rounded-[1.25rem] max-[47.5rem]:px-[clamp(1.25rem,5vw,1.5rem)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 left-1/4 max-[47.5rem]:top-[35%] max-[47.5rem]:left-0"
      >
        <Image
          src="/images/hero1.png"
          alt=""
          fill
          sizes="(max-width: 47.5rem) 100vw, (max-width: 94rem) 75vw, 67.5rem"
          className="object-cover object-[center_55%] max-[47.5rem]:object-center"
        />
        <div
          className="absolute inset-0 hidden max-[47.5rem]:block"
          style={{
            background: "linear-gradient(180deg, #260707, transparent 35%)",
          }}
        />
        <div
          className="absolute inset-0 max-[47.5rem]:hidden"
          style={{
            background:
              "linear-gradient(90deg, #260606 0%, transparent 28%)",
          }}
        />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 max-[47.5rem]:hidden"
        style={{
          background:
            "linear-gradient(90deg, #1a0606f2 0%, #36090899 40%, transparent 76%), linear-gradient(0deg, #120606a6 0%, transparent 40%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden max-[47.5rem]:block"
        style={{ background: "linear-gradient(180deg, #1a0606 0%, #230707b0 35%, transparent 70%)" }}
      />
      <div className="relative z-10 grid grid-cols-12 items-start gap-x-3 pt-[2.8125rem] max-[47.5rem]:block max-[47.5rem]:pt-2.5">
        <div className="col-span-full mb-[2.375rem] inline-flex w-fit max-w-full items-center gap-[0.4375rem] rounded-full border border-[#ffffff45] px-[0.6875rem] py-1.5 text-[0.625rem] leading-normal tracking-[.015em] text-[#ebdeda] max-[47.5rem]:mb-9">
          <span className="size-[0.3125rem] rounded-full bg-(--red)" />
          <span>Creative technology agency</span>
        </div>

        <h1 id="hero-title" aria-live="polite" aria-atomic="true" className="grid col-span-full mb-8.5 text-[clamp(4.25rem,8.3vw,8.25rem)] font-normal leading-[.88] tracking-[-.078em] text-(--paper) max-[65.625rem]:text-[clamp(3.625rem,9vw,6.25rem)] max-[47.5rem]:mb-6 max-[47.5rem]:text-[clamp(2.9375rem,9.7vw,4.75rem)] max-[47.5rem]:tracking-[-.07em] max-[24.375rem]:text-[clamp(2rem,11.3vw,2.75rem)]">
          {HERO_SLIDES.map(({ line1, line2 }, index) => (
            <span
              key={line1}
              aria-hidden={index !== slideIndex}
              className={`col-start-1 row-start-1 ${index === slideIndex ? "" : "invisible"}`}
            >
              <span className="block">{line1}</span>
              <span className="ml-[9%] block max-[47.5rem]:ml-[4%]">
                {line2.replace(/\.$/, "")}
                {line2.endsWith(".") && <span className="text-[#ff4b40]">.</span>}
              </span>
            </span>
          ))}
        </h1>

        <div className="col-start-2 col-end-7">
          <div className="grid mb-6 w-[calc(80%-0.15rem)] max-w-[19.375rem] max-[47.5rem]:w-full text-base leading-[1.4] tracking-[-.02em] text-[#f0deda] max-[47.5rem]:mb-5 max-[47.5rem]:max-w-[18.125rem] max-[47.5rem]:text-[0.9375rem]">
            {HERO_SLIDES.map(({ line1, copy }, index) => (
              <p
                key={line1}
                aria-hidden={index !== slideIndex}
                className={`col-start-1 row-start-1 ${index === slideIndex ? "" : "invisible"}`}
              >
                {copy}
              </p>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-6 max-[47.5rem]:gap-3.5">
            <Link
              href="#contact"
              className="inline-flex items-center justify-center gap-3 whitespace-nowrap rounded-full border border-(--paper) bg-(--paper) px-[1.125rem] py-3 text-[0.8125rem] font-normal text-[#160909] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#ffb4af] hover:bg-[#ffb4af]"
            >
              <span>Start a project</span>
              <ArrowUpRight className="h-[1em] w-[1em] shrink-0" strokeWidth={1.75} />
            </Link>

            <Link
              href="#work"
              className="inline-flex items-center gap-2 border-b border-white/30 py-2.5 text-sm font-normal text-(--paper) transition-colors hover:text-[#ff8b80]"
            >
              <span>Our work</span>
              <ArrowRight className="h-[1em] w-[1em] shrink-0" strokeWidth={1.75} />
            </Link>
          </div>
        </div>
      </div>

      <div className="absolute right-(--gutter) bottom-[2.1875rem] z-20 flex items-center gap-2.5 text-xs text-[#f7c2bb] max-[47.5rem]:right-[1.0625rem] max-[47.5rem]:bottom-[1.125rem]">
        <span className="tabular-nums">
          0{slideIndex + 1} / 0{HERO_SLIDES.length}
        </span>
        <button
          type="button"
          aria-label="Previous banner"
          onClick={() => dispatch(prevHeroSlide())}
          className="inline-grid h-8.5 w-8.5 place-items-center rounded-full border border-white/50 bg-[#140505]/40 transition-colors hover:bg-[#ff3535] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff9a91]"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
        </button>
        <button
          type="button"
          aria-label="Next banner"
          onClick={() => dispatch(nextHeroSlide())}
          className="inline-grid h-8.5 w-8.5 place-items-center rounded-full border border-white/50 bg-[#140505]/40 transition-colors hover:bg-[#ff3535] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff9a91]"
        >
          <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
        </button>
      </div>
    </section>
  );
};

export default Hero;
