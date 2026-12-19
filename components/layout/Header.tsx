"use client";

import { useEffect, useState } from "react";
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
    <header id="header" className={solid ? "solid" : undefined}>
      <a className="wordmark" href="#top" aria-label="Crystal — home">
        CRYSTAL<small>HOTELS</small>
      </a>
      <nav className="main" aria-label="Primary">
        <a href="#rooms">Rooms &amp; Suites</a>
        <a href="#dining">Dining</a>
        <a href="#experiences">Experiences</a>
        <a href="#about">About</a>
      </nav>
      <div className="nav-right">
        <button className="btn light" type="button" onClick={onBookClick}>
          Book a stay <ArrowRight />
        </button>
        <button
          id="burger"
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
