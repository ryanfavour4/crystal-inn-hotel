"use client";

import { useEffect, useState } from "react";
import { sansFont, serifFont } from "@/app/fonts";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onBookClick: () => void;
}

const MENU_LINKS = [
  { href: "#rooms", num: "01", label: "Rooms & Suites" },
  { href: "#dining", num: "02", label: "Dining" },
  { href: "#experiences", num: "03", label: "Experiences" },
  { href: "#about", num: "04", label: "About" },
  { href: "#location", num: "05", label: "Location" },
];

export function MobileMenu({ isOpen, onClose, onBookClick }: MobileMenuProps) {
  const [mounted, setMounted] = useState(false);
  const [animateOpen, setAnimateOpen] = useState(false);

  useEffect(() => {
    let raf1 = 0;
    let raf2 = 0;
    let timer = 0;

    if (isOpen) {
      raf1 = window.requestAnimationFrame(() => {
        setMounted(true);
        raf2 = window.requestAnimationFrame(() => {
          setAnimateOpen(true);
        });
      });
    } else {
      raf1 = window.requestAnimationFrame(() => {
        setAnimateOpen(false);
      });
      timer = window.setTimeout(() => {
        setMounted(false);
      }, 720);
    }

    return () => {
      if (raf1) window.cancelAnimationFrame(raf1);
      if (raf2) window.cancelAnimationFrame(raf2);
      if (timer) window.clearTimeout(timer);
    };
  }, [isOpen]);

  const show = isOpen || mounted;
  const stateClasses = [show ? "show" : "", animateOpen ? "open" : ""]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      id="menu"
      className={`fixed inset-0 z-[150] bg-ivory text-ink flex-col pt-[26px] container-pad pb-[calc(30px+env(safe-area-inset-bottom,0px))]${stateClasses ? ` ${stateClasses}` : ""}`}
      role="dialog"
      aria-label="Menu"
    >
      <div className="flex justify-between items-center">
        <span className={`${serifFont.className} wordmark`}>
          CRYSTAL<small className={sansFont.className}>HOTELS</small>
        </span>
        <button
          className="w-11 h-11 text-[26px] leading-none font-light"
          id="menuClose"
          type="button"
          aria-label="Close menu"
          onClick={onClose}
        >
          ×
        </button>
      </div>
      <nav className="my-auto flex flex-col gap-[6px]">
        {MENU_LINKS.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className={`${serifFont.className} text-[clamp(38px,10vw,56px)] leading-[1.15] py-[6px] flex items-baseline gap-4`}
            onClick={onClose}
          >
            <small
              className={`${sansFont.className} text-[10px] tracking-[.3em] text-faint`}
            >
              {item.num}
            </small>
            {item.label}
          </a>
        ))}
      </nav>
      <div>
        <button
          className="btn dark w-full justify-center p-[19px]"
          type="button"
          onClick={() => {
            onClose();
            onBookClick();
          }}
        >
          Book your stay
        </button>
        <p className="mt-5 text-muted text-[12.5px] tracking-[.08em]">
          A refined stay, redefined.
        </p>
      </div>
    </div>
  );
}
