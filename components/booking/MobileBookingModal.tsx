"use client";

import { useEffect, useState } from "react";
import { serifFont } from "@/app/fonts";

interface MobileBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

export function MobileBookingModal({
  isOpen,
  onClose,
  children,
}: MobileBookingModalProps) {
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
      }, 680);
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
      id="bookModal"
      className={`fixed inset-0 z-[160] bg-ivory flex-col${stateClasses ? ` ${stateClasses}` : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label="Book your stay"
    >
      <div className="flex justify-between items-center pt-5 container-pad pb-2">
        <span className={`${serifFont.className} font-normal text-[30px]`}>
          Book your <em>stay</em>
        </span>
        <button
          className="w-11 h-11 text-[26px] leading-none font-light"
          id="bookClose"
          type="button"
          aria-label="Close booking"
          onClick={onClose}
        >
          ×
        </button>
      </div>
      <div
        className="overflow-y-auto pt-[14px] container-pad pb-[calc(28px+env(safe-area-inset-bottom,0px))] flex-1"
        id="bookSlot"
      >
        {show ? children : null}
      </div>
    </div>
  );
}
