"use client";

import { useEffect, useState } from "react";
import { sansFont, serifFont } from "@/app/fonts";
import { ArrowRight } from "@/components/ui/ArrowIcons";

interface HeaderProps {
  menuOpen: boolean;
  onOpenMenu: () => void;
  onBookClick: () => void;
}

export function Header({ menuOpen, onOpenMenu, onBookClick }: HeaderProps) {
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setSolid(window.scrollY > window.innerHeight * 0.72);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      id="header"
      className={`fixed inset-x-0 top-0 z-[100] grid grid-cols-[1fr_auto_1fr] max-[1020px]:grid-cols-[1fr_auto] items-center py-[26px] container-pad max-[720px]:px-5 max-[720px]:py-[18px] text-white${solid ? " solid" : ""}`}
    >
      <a
        className={`${serifFont.className} wordmark`}
        href="#top"
        aria-label="Crystal — home"
      >
        CRYSTAL<small className={sansFont.className}>HOTELS</small>
      </a>
      <nav
        className="main flex gap-[clamp(20px,3.4vw,48px)] max-[1020px]:hidden"
        aria-label="Primary"
      >
        <a
          className="text-[11.5px] font-semibold tracking-[.22em] uppercase py-[10px] px-[2px] relative"
          href="#rooms"
        >
          Rooms &amp; Suites
        </a>
        <a
          className="text-[11.5px] font-semibold tracking-[.22em] uppercase py-[10px] px-[2px] relative"
          href="#dining"
        >
          Dining
        </a>
        <a
          className="text-[11.5px] font-semibold tracking-[.22em] uppercase py-[10px] px-[2px] relative"
          href="#experiences"
        >
          Experiences
        </a>
        <a
          className="text-[11.5px] font-semibold tracking-[.22em] uppercase py-[10px] px-[2px] relative"
          href="#about"
        >
          About
        </a>
      </nav>
      <div className="justify-self-end flex items-center gap-[14px]">
        <button
          className="btn light max-[720px]:hidden"
          type="button"
          onClick={onBookClick}
        >
          Book a stay <ArrowRight />
        </button>
        <button
          id="burger"
          className="hidden max-[1020px]:grid w-11 h-11 place-items-center"
          type="button"
          aria-label="Open menu"
          aria-expanded={menuOpen}
          onClick={onOpenMenu}
        >
          <span>
            <i />
            <i />
          </span>
        </button>
      </div>
    </header>
  );
}
