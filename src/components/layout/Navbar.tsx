"use client";

import { useState } from "react";
import { Container } from "./Container";
import Link from "next/link";
import Image from "next/image";
import { useAppDispatch, useAppSelector } from "@/store/hook";
import { Button } from "../ui/button";
import { setMobileMenuOpen, toggleMobileMenu } from "@/store/slices/uiSlice";
import { ArrowUpRight, Menu, X } from "lucide-react";

const NAV_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "About us", href: "#about" },
  { label: "Recruitment", href: "#recruitment" },
  { label: "Contact", href: "#contact" },
] as const;

const Navbar = () => {
  const dispatch = useAppDispatch();
  const isOpen = useAppSelector((state) => state.ui.isMobileMenuOpen);
  const [activeHref, setActiveHref] = useState<string>("#home");

  const handleLinkClick = (href: string) => {
    setActiveHref(href);
    dispatch(setMobileMenuOpen(false));
  };

  return (
    <header className="sticky top-0 z-30 border-b border-white/5 bg-[#100909]/95 backdrop-blur-md">
      <Container className="relative flex h-17 items-center justify-between gap-4 md:h-21 md:gap-6 px-5">
        <Link
          href="#home"
          onClick={() => handleLinkClick("#home")}
          className="whitespace-nowrap text-[clamp(1.3125rem, 1.6vw, 1.4375rem)] font-bold tracking-[-0.06em] text-(--paper) transition-opacity hover:opacity-90 focus-visible:outline-offset-4 focus-visible:outline-[#ff9a91]"
        >
          <Image
            src="/images/adv_digital_logo 1.png"
            alt="ADV DIGITAL"
            width={160}
            height={40}
            priority
            className="h-[clamp(1.75rem,2.4vw,2.25rem)] w-auto object-contain"
          />
        </Link>

        <nav
          id="main-navigation"
          aria-label="Main navigation"
          className={`${
            isOpen ? "flex" : "hidden"
          } absolute left-0 right-0 top-[calc(100%+0.25rem)] flex-col items-stretch gap-1 rounded-2xl border border-[#a92e2e]/60 bg-[#220808] p-3 text-xs md:static md:flex md:flex-row md:items-center md:gap-1 md:rounded-full md:border-white/25 md:bg-transparent md:p-1`}
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeHref === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => handleLinkClick(item.href)}
                className={`rounded-full px-4 py-3 transition-colors md:px-[clamp(0.625rem, 1.1vw, 1.0625rem)] md:py-2.5 ${
                  isActive
                    ? "bg-(--paper) text-[#160909]"
                    : "text-[var-(--paper)] hover:text-[#ff6869]"
                } focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff9a91]`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA Pill */}
        <Link
         href="#contact"
         onClick={() => handleLinkClick("#contact")}
         className="hidden items-center justify-center gap-3 whitespace-nowrap rounded-full border border-white/55 bg-transparent px-4.5 py-3 text-[0.8125rem] font-normal text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff9a91] md:inline-flex"
        >
          <span>Get in touch</span>
          <ArrowUpRight className="h-[1em] w-[1em] shrink-0" strokeWidth={1.75} />
        </Link>

        <Button
         type="button"
         variant="ghost"
         size="icon"
         aria-expanded={isOpen}
         aria-controls="main-navigation"
         aria-label="Toggle menu"
         onClick={() => dispatch(toggleMobileMenu())}
         className="rounded-full text-2xl text-(--paper) hover:bg-white/10 hover:text-(--paper) md:hidden"
        >
          {isOpen ? (
            <X className="h-6 w-6" strokeWidth={1.75} />
          ) : (
            <Menu className="h-6 w-6" strokeWidth={1.75} />
          )}
        </Button>
      </Container>
    </header>
  );
};

export default Navbar;
