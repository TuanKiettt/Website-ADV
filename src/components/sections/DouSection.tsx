"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function DuoSection() {
  return (
    <div className="grid mb-2 min-w-0 grid-cols-1 gap-[clamp(0.75rem,1.2vw,1rem)] lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
      {/* 04 / About us (ảnh contact.png ở góc dưới bên phải) */}
      <section
        id="about"
        className="relative flex min-h-87.5 flex-col items-start justify-start overflow-hidden rounded-[1.25rem] border border-[#ff5845]/20 p-(--gutter) md:rounded-[1.625rem] lg:min-h-122.5 lg:p-[clamp(1.5rem,3vw,2.1875rem)]"
        style={{
          background:
            "radial-gradient(ellipse at 100% 50%, #bd1514 0%, #390a0a 60%, #190606 100%)",
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 left-[18%] top-[30%] lg:left-[30%]"
        >
          <Image
            src="/images/contact.png"
            alt=""
            fill
            sizes="(max-width: 768px) 100vw, 55vw"
            className="object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, #2b0909 0%, transparent 55%)",
            }}
          />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, #1b0808b0 0%, transparent 60%, #1b0808d0 100%)",
          }}
        />

        <div className="relative z-10 inline-flex w-max items-center gap-1.75 rounded-full border border-white/25 px-2.75 py-1.5 text-[0.625rem] text-[#ebdeda]">
          <span className="h-1.25 w-1.25 rounded-full bg-(--red)" />
          <span>04 / About us</span>
        </div>

        <h2 className="relative z-10 mb-5 mt-6.75 max-w-full text-[clamp(2.25rem,4.35vw,4.25rem)] font-normal leading-[0.95] tracking-[-0.07em] text-(--paper)">
          A creative agency
          <br />
          <em className="not-italic text-[#ff5147]">for what&apos;s next.</em>
        </h2>

        <p className="relative z-10 mt-auto max-w-[min(80%,24ch)] pt-2 text-[0.9375rem] leading-[1.4] tracking-[-0.02em] text-[#c6b7b2]">
          We combine innovative thinking and advanced technology to develop
          marketing strategies tailored to our clients.
        </p>

        <Link
          href="/recruitment"
          className="relative z-10 mt-3 inline-flex items-center gap-2 rounded-full border border-(--paper) bg-(--paper) px-4.5 py-3 text-[0.8125rem] text-[#160909] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#ffb4af] hover:bg-[#ffb4af]"
        >
          <span>Learn more</span>
          <ArrowRight className="h-[1em] w-[1em]" strokeWidth={1.75} />
        </Link>
      </section>

      {/* 05 / Recruitment (ảnh recruitment.png ở góc dưới bên phải) */}
      <section
        id="recruitment"
        className="relative flex min-h-87.5 flex-col items-start justify-start overflow-hidden rounded-[1.25rem] border border-[#ff5845]/20 p-(--gutter) md:rounded-[1.625rem] lg:min-h-122.5 lg:p-[clamp(1.5rem,3vw,2.1875rem)]"
        style={{
          background:
            "radial-gradient(ellipse at 100% 50%, #bd1514 0%, #390a0a 60%, #190606 100%)",
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 left-[18%] top-[30%] lg:left-[30%]"
        >
          <Image
            src="/images/recruitment.png"
            alt=""
            fill
            sizes="(max-width: 768px) 100vw, 45vw"
            className="object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, #2b0909 0%, transparent 55%)",
            }}
          />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, #1b0808b0 0%, transparent 60%, #1b0808d0 100%)",
          }}
        />

        <div className="relative z-10 inline-flex w-max items-center gap-1.75 rounded-full border border-white/25 px-2.75 py-1.5 text-[0.625rem] text-[#ebdeda]">
          <span className="h-1.25 w-1.25 rounded-full bg-(--red)" />
          <span>05 / Recruitment</span>
        </div>

        <h2 className="relative z-10 mb-5 mt-6.75 max-w-full text-[clamp(2.25rem,4.35vw,4.25rem)] font-normal leading-[0.95] tracking-[-0.07em] text-(--paper)">
          Make great work
          <br />
          <em className="not-italic text-[#ff5147]">with us.</em>
        </h2>

        <p className="relative z-10 mt-auto max-w-[min(80%,24ch)] pt-2 text-[0.9375rem] leading-[1.4] tracking-[-0.02em] text-[#c6b7b2]">
          A dynamic creative environment, supportive culture and talented
          teammates.
        </p>

        <Link
          href="#contact"
          className="relative z-10 mt-3 inline-flex items-center gap-2 rounded-full border border-(--paper) bg-(--paper) px-4.5 py-3 text-[0.8125rem] text-[#160909] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#ffb4af] hover:bg-[#ffb4af]"
        >
          <span>View open positions</span>
          <ArrowRight className="h-[1em] w-[1em]" strokeWidth={1.75} />
        </Link>
      </section>
    </div>
  );
}