"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { serifFont } from "@/app/fonts";

interface OpeningCurtainProps {
  reduced: boolean;
  onReady: () => void;
}

const LETTERS = "CRYSTAL".split("");

export function OpeningCurtain({ reduced, onReady }: OpeningCurtainProps) {
  const [lifting, setLifting] = useState(false);
  const [removed, setRemoved] = useState(false);
  const doneCalledRef = useRef(false);
  const removeTimerRef = useRef<number | null>(null);

  const finish = useCallback(() => {
    if (doneCalledRef.current) return;
    doneCalledRef.current = true;
    setLifting(true);
    onReady();
    removeTimerRef.current = window.setTimeout(() => {
      setRemoved(true);
    }, 1100);
  }, [onReady]);

  useEffect(() => {
    if (reduced) {
      onReady();
      return;
    }

    const timer = window.setTimeout(finish, 1150);
    return () => {
      window.clearTimeout(timer);
      if (removeTimerRef.current !== null) {
        window.clearTimeout(removeTimerRef.current);
      }
    };
  }, [reduced, finish, onReady]);

  if (reduced || removed) return null;

  return (
    <div
      id="curtain"
      className={`fixed inset-0 z-[200] bg-ivory grid place-items-center${lifting ? " lift" : ""}`}
      aria-hidden="true"
      onClick={finish}
    >
      <div
        className={`${serifFont.className} word flex text-[clamp(30px,6vw,54px)] tracking-[.55em] [text-indent:.55em]`}
        id="curtainWord"
      >
        {LETTERS.map((ch, i) => (
          <span key={i} style={{ animationDelay: `${i * 0.07}s` }}>
            {ch}
          </span>
        ))}
      </div>
      <small className="absolute mt-[110px] text-[10px] tracking-[.4em] text-faint uppercase">
        Hotels &amp; Residences
      </small>
    </div>
  );
}
