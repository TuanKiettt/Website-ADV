import Link from "next/link";
import Image from "next/image";
import { Container } from "./Container";
import { ArrowUp, ArrowUpRight } from "lucide-react";

const FOOTER_NAV = [
  { label: "About us", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Our work", href: "#work" },
  { label: "Recruitment", href: "#recruitment" },
] as const;

const Footer = () => {
  return (
    <footer>
      <Container>
        <div className="grid grid-cols-2 gap-6 px-2 pb-4 pt-7 md:grid-cols-[2fr_1fr_1.2fr] md:gap-[2.1875rem] md:px-4 md:pb-6 md:pt-11">
          <div className="col-span-2 md:col-span-1">
            <Link
              href="#home"
              className="inline-block whitespace-nowrap text-[clamp(1.3125rem,1.6vw,2.4375rem)] font-bold tracking-[-0.06rem] text-(--paper)"
            >
              <Image
                src="/images/adv_digital_logo 1.png"
                alt="ADV DIGITAL"
                width={160}
                height={40}
                className="h-[clamp(1.75rem,2.4vw,2.25rem)] w-auto object-contain"
              />
            </Link>
            <p className="mt-3 text-[0.8125rem] leading-[1.6] text-[#c3aeab]">
              ADV Digital Advertisement Media CO., LTD
            </p>
            <p className="mt-2 max-w-[34ch] text-[0.8125rem] leading-[1.6] text-[#c3aeab]">
              P7-12B.15, Floor 12B, Park 07, Vinhomes Central Park, 720A Dien Bien Phu, Thanh My Tay Ward, Ho Chi Minh City, Viet Nam
            </p>
          </div>

          <div>
            <h4 className="mb-3.5 text-[0.8125rem] font-normal tracking-[-0.01em] text-white">
              Navigation
            </h4>
            <ul className="space-y-1.5">
              {FOOTER_NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="block break-words text-[0.8125rem] leading-[1.6] text-[#c3aeab] transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-3.5 text-[0.8125rem] font-normal tracking-[-0.01em] text-white">
              Contact
            </h4>
            <ul className="space-y-1.5">
              <li>
                <a
                  href="mailto:info@adv.digital"
                  className="block break-words text-[0.8125rem] leading-[1.6] text-[#c3aeab] transition-colors hover:text-white"
                >
                  info@adv.digital
                </a>
              </li>
              <li>
                <a
                  href="tel:+84934593437"
                  className="block break-words text-[0.8125rem] leading-[1.6] text-[#c3aeab] transition-colors hover:text-white"
                >
                  (+84) 093 4593 437
                </a>
              </li>
              <li>
                <a
                  href="https://advietnam.vn/info/contact-us-1.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[0.8125rem] leading-[1.6] text-[#c3aeab] transition-colors hover:text-white"
                >
                  <span>Contact &amp; map</span>
                  <ArrowUpRight
                    className="h-[1em] w-[1em] shrink-0"
                    strokeWidth={1.75}
                  />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-(--line) px-2 py-4 text-[0.625rem] tracking-[0.015em] text-[#bca5a2] md:px-5 md:pb-6 md:pt-4">
          <span>ADV DIGITAL / WEBSITE REDESIGN CONCEPT</span>
          <Link
            href="#home"
            className="inline-flex items-center gap-1 transition-colors hover:text-white"
          >
            <span>Back to top</span>
            <ArrowUp
              className="h-[1.1em] w-[1.1em] shrink-0"
              strokeWidth={1.75}
            />
          </Link>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
