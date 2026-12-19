"use client";

import { useEffect, useState } from "react";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onBookClick: () => void;
}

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
  const cls = [show ? "show" : "", animateOpen ? "open" : ""]
    .filter(Boolean)
    .join(" ");

  return (
    <div id="menu" className={cls || undefined} role="dialog" aria-label="Menu">
      <div className="top">
        <span className="wordmark">
          CRYSTAL<small>HOTELS</small>
        </span>
        <button
          className="x"
          id="menuClose"
          type="button"
          aria-label="Close menu"
          onClick={onClose}
        >
          ×
        </button>
      </div>
      <nav>
        <a href="#rooms" onClick={onClose}>
          <small>01</small>Rooms &amp; Suites
        </a>
        <a href="#dining" onClick={onClose}>
          <small>02</small>Dining
        </a>
        <a href="#experiences" onClick={onClose}>
          <small>03</small>Experiences
        </a>
        <a href="#about" onClick={onClose}>
          <small>04</small>About
        </a>
        <a href="#location" onClick={onClose}>
          <small>05</small>Location
        </a>
      </nav>
      <div>
        <button
          className="btn dark"
          type="button"
          style={{ width: "100%", justifyContent: "center", padding: "19px" }}
          onClick={() => {
            onClose();
            onBookClick();
          }}
        >
          Book your stay
        </button>
        <p className="foot" style={{ marginTop: "20px" }}>
          A refined stay, redefined.
        </p>
      </div>
    </div>
  );
}
