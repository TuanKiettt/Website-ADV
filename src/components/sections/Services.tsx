"use client";

import { ArrowUpRight } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { SERVICES, type ServiceItem } from "@/data/services";
import { useAppDispatch, useAppSelector } from "@/store/hook";
import { setSelectedServiceId } from "@/store/slices/uiSlice";

const CARD_STYLES: Record<ServiceItem["variant"], string> = {
  paper: "bg-[#f3ede4] text-[#21100c]",
  red: "bg-[#dd231d] text-[#fff4ed]",
};

const ARROW_STYLES: Record<ServiceItem["variant"], string> = {
  paper: "bg-[#23100e] text-white",
  red: "bg-[#f7eee5] text-[#3e0b06]",
};

export function Services() {
  const dispatch = useAppDispatch();
  const selectedId = useAppSelector((state) => state.ui.selectedServiceId);
  const selectedService = SERVICES.find((s) => s.id === selectedId) ?? null;

  return (
    <section
      id="services"
      className="relative mb-2 min-w-0 overflow-hidden rounded-[1.25rem] border border-[#ff5845]/20 bg-[#180b0a] p-(--gutter) md:rounded-[1.625rem]"
      style={{
        backgroundImage:
          "radial-gradient(ellipse at 85% 0%, #4a0b0a 0%, transparent 55%)",
      }}
    >
      {/* Intro: Badge bên trái, Heading lệch phải */}
      <div className="mb-6.5 flex flex-col items-start gap-[clamp(1.25rem,3vw,2.375rem)] md:grid md:grid-cols-12 md:gap-x-3">
        <div className="inline-flex w-max max-w-full items-center gap-1.75 rounded-full border border-white/25 px-2.75 py-1.5 text-[0.625rem] font-normal tracking-[0.015em] text-[#ebdeda] md:col-span-3">
          <span className="h-1.25 w-1.25 rounded-full bg-(--red)" />
          <span>01 / Our services</span>
        </div>

        <h2 className="max-w-full self-end pl-[min(32%,7rem)] text-[clamp(2rem,10vw,3rem)] md:pl-0 md:text-[clamp(2.875rem,6vw,5.875rem)] font-normal leading-[0.95] tracking-[-0.07em] text-(--paper) md:col-span-7 md:col-start-6 md:self-auto">
          What we do
          <span className="text-(--red)">.</span>
          <br />
          <em className="not-italic text-[#ff5147] inline-block pl-[clamp(0.5rem,4vw,1.5rem)] md:pl-[13%]">
            Real impact.
          </em>
        </h2>
      </div>

      {/* Grid 3 thẻ đều nhau trên 1 hàng (desktop) */}
      <div className="grid grid-cols-1 gap-[clamp(0.5rem,1.2vw,1rem)] lg:grid-cols-3">
        {SERVICES.map((service) => (
          <button
            key={service.id}
            type="button"
            onClick={() => dispatch(setSelectedServiceId(service.id))}
            className={`group relative flex min-h-[clamp(11rem,45vw,14rem)] min-w-0 flex-col items-start rounded-[1.1875rem] p-[clamp(0.625rem,3vw,1.25rem)] text-left transition-all duration-200 hover:-translate-y-0.75 hover:shadow-[0_0.75rem_1.5625rem_rgba(0,0,0,0.2)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff9a91] lg:min-h-84 lg:p-6 ${CARD_STYLES[service.variant]}`}
          >
            {/* Mũi tên góc trên phải */}
            <span
              aria-hidden="true"
              className={`absolute right-3 top-3 grid size-[clamp(1.35rem,3vw,1.9375rem)] place-items-center rounded-full transition-transform duration-200 group-hover:scale-105 lg:right-5 lg:top-5 ${ARROW_STYLES[service.variant]}`}
            >
              <ArrowUpRight className="h-[0.95em] w-[0.95em]" strokeWidth={1.75} />
            </span>

            <span className="mb-3 block pr-7 text-[0.625rem] tracking-[0.03em] opacity-65">
              {service.index} /
            </span>

            <h3 className="max-w-full wrap-anywhere text-[clamp(1.125rem,5.4vw,1.5rem)] lg:text-[clamp(1.5rem,2.4vw,2.25rem)] font-normal leading-[1.02] tracking-[-0.055em]">
              {service.shortTitle}
            </h3>

            <p className="mt-auto max-w-[28ch] pt-4 text-[clamp(0.6875rem,3vw,0.8125rem)] leading-[1.4] tracking-[-0.015em] opacity-78">
              {service.description}
            </p>
          </button>
        ))}
      </div>

      {/* Khối mô tả phụ ở góc dưới bên trái */}
      <div className="mt-7 max-w-88 md:mt-9">
        <p className="mb-4 text-[0.875rem] leading-[1.45] tracking-[-0.02em] text-[#d3c3be]">
          Integrated marketing solutions, from creative production to digital
          technology.
        </p>
        <a
          href="#"
          className="inline-flex items-center gap-2 border-b border-white/30 py-2 text-[0.8125rem] font-normal text-(--paper) transition-colors hover:text-[#ff8b80]"
        >
          <span>Explore services</span>
          <ArrowUpRight className="h-[1em] w-[1em] shrink-0" strokeWidth={1.75} />
        </a>
      </div>

      {/* Modal chi tiết dịch vụ dùng shadcn Dialog */}
      <Dialog
        open={Boolean(selectedService)}
        onOpenChange={(open) => {
          if (!open) dispatch(setSelectedServiceId(null));
        }}
      >
        <DialogContent className="max-w-[min(41.25rem,92vw)] rounded-[1.25rem] border border-[#a4403b] bg-[#260b0b] p-7.5 text-white">
          {selectedService && (
            <>
              <DialogHeader className="text-left">
                <div className="mb-2 inline-flex w-max items-center gap-1.75 rounded-full border border-white/25 px-2.75 py-1.5 text-[0.625rem] text-[#ebdeda]">
                  <span className="h-1.25 w-1.25 rounded-full bg-(--red)" />
                  <span>Service {selectedService.index}</span>
                </div>
                <DialogTitle className="text-[clamp(1.75rem,3vw,2.75rem)] font-normal tracking-[-0.055em] text-white">
                  {selectedService.fullTitle}
                </DialogTitle>
                <DialogDescription className="text-[0.9375rem] leading-[1.65] text-[#dfc4be]">
                  {selectedService.description}
                </DialogDescription>
              </DialogHeader>

              <div className="mt-2">
                <a
                  href={selectedService.url || "#"}
                  className="inline-flex items-center gap-2 rounded-full bg-(--paper) px-4.5 py-3 text-[0.8125rem] text-[#160909] transition-colors hover:bg-[#ffb4af]"
                >
                  <span>View original service</span>
                  <ArrowUpRight className="h-[1em] w-[1em]" strokeWidth={1.75} />
                </a>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}