import Image from "next/image";
import { CLIENTS } from "@/data/clients";

export function Clients() {
  return (
    <section
      id="partners"
      className=" mb-2 min-w-0 overflow-hidden rounded-[1.25rem] p-(--gutter) md:rounded-[1.625rem]"
      style={{
        background:
          "linear-gradient(180deg, #1b0707 0%, #5e1110 48%, #c9201c 100%)",
      }}
    >
      {/* Header */}
      <div className="mb-7 flex flex-col gap-5 md:grid md:grid-cols-[1fr_2fr] md:items-start md:gap-4">
        <div className="inline-flex w-max max-w-full items-center gap-1.75 rounded-full border border-white/25 px-2.75 py-1.5 text-[0.625rem] font-normal tracking-[0.015em] text-[#ebdeda]">
          <span className="h-1.25 w-1.25 rounded-full bg-(--red)" />
          <span>03 / Our clients</span>
        </div>

        <h2 className="max-w-full self-end text-right text-[clamp(2rem,10vw,4.6875rem)] md:text-[clamp(2.5rem,5vw,4.6875rem)] font-normal leading-[0.95] tracking-[-0.07em] text-(--paper) md:self-auto md:text-right">
          Who we <em className="not-italic text-[#ff8b80]">work with.</em>
        </h2>
      </div>

      {/* Khung nền sáng chứa lưới logo 6 cột (desktop) / 3 cột (mobile) */}
      <div className="rounded-[0.9375rem] bg-[#f8f3ed] p-[clamp(0.625rem,2.6vw,2rem)]">
        <div className="grid grid-cols-3 items-center gap-[clamp(0.5rem,2vw,2rem)] sm:grid-cols-4 lg:grid-cols-6">
          {CLIENTS.map((client) => (
            <div
              key={client.name}
              className="relative h-[clamp(2.5rem,7vw,4rem)] min-w-0"
            >
              <Image
                src={client.logo}
                alt={client.name}
                fill
                sizes="(max-width: 640px) 30vw, (max-width: 768px) 22vw, 15vw"
                className="object-contain p-1 transition-transform duration-200 hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
