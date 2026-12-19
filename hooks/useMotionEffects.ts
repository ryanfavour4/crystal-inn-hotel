"use client";

import { useEffect } from "react";

const EASE = "cubic-bezier(.22,1,.36,1)";

export function useMotionEffects(reduced: boolean) {
  useEffect(() => {
    const played = new WeakSet<Element>();
    let pending = reduced
      ? []
      : Array.from(document.querySelectorAll<HTMLElement>(".reveal,.imgreveal"));

    function playEntrance(el: HTMLElement) {
      if (played.has(el)) return;
      played.add(el);
      if (el.classList.contains("imgreveal")) {
        el.animate(
          [{ clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)" }],
          { duration: 1050, easing: EASE }
        );
        const img = el.querySelector("img");
        if (img && !el.classList.contains("room-view")) {
          img.animate([{ scale: "1.14" }, { scale: "1" }], {
            duration: 1600,
            easing: EASE,
          });
        }
      } else {
        el.animate(
          [
            { opacity: 0, transform: "translateY(34px)" },
            { opacity: 1, transform: "none" },
          ],
          { duration: 850, easing: EASE }
        );
      }
    }

    function sweep() {
      pending = pending.filter((el) => {
        const r = el.getBoundingClientRect();
        if (
          r.top < window.innerHeight * 1.12 &&
          r.bottom > -window.innerHeight * 0.5
        ) {
          playEntrance(el);
          return false;
        }
        return true;
      });
    }

    let io: IntersectionObserver | null = null;
    if (!reduced && "IntersectionObserver" in window) {
      io = new IntersectionObserver(
        () => {
          sweep();
        },
        { rootMargin: "60% 0px 60% 0px", threshold: 0 }
      );
      pending.forEach((el) => io?.observe(el));
    }

    window.addEventListener("scroll", sweep, { passive: true });
    window.addEventListener("resize", sweep);
    sweep();
    const t1 = window.setTimeout(sweep, 400);
    const t2 = window.setTimeout(sweep, 1400);

    // Word reveal
    const wordHeading = document.getElementById("wordReveal");
    const words = wordHeading
      ? Array.from(wordHeading.querySelectorAll<HTMLElement>(".w"))
      : [];
    let wordTicking = false;
    let wordRaf = 0;

    function wordsOnScroll() {
      if (!wordHeading) return;
      const r = wordHeading.getBoundingClientRect();
      const p = (window.innerHeight * 0.95 - r.top) / (window.innerHeight * 0.62);
      const n = Math.max(
        0,
        Math.min(words.length, Math.round(p * words.length))
      );
      words.forEach((w, i) => w.classList.toggle("on", i < n));
      wordTicking = false;
    }

    const onWordScroll = () => {
      if (!wordTicking) {
        wordTicking = true;
        wordRaf = window.requestAnimationFrame(wordsOnScroll);
      }
    };

    let wt1 = 0;
    let wt2 = 0;
    if (reduced) {
      words.forEach((w) => w.classList.add("on"));
    } else if (wordHeading) {
      window.addEventListener("scroll", onWordScroll, { passive: true });
      window.addEventListener("resize", wordsOnScroll);
      wordsOnScroll();
      wt1 = window.setTimeout(wordsOnScroll, 500);
      wt2 = window.setTimeout(wordsOnScroll, 1500);
    }

    // Parallax
    const layers = Array.from(
      document.querySelectorAll<HTMLElement>("[data-parallax]")
    );
    let parallaxBusy = false;
    let parallaxRaf = 0;

    function parallax() {
      layers.forEach((img) => {
        const parent = img.parentElement;
        if (!parent) return;
        const box = parent.getBoundingClientRect();
        if (box.bottom < 0 || box.top > window.innerHeight) return;
        const p =
          (box.top + box.height / 2 - window.innerHeight / 2) /
          window.innerHeight;
        const speed = parseFloat(img.dataset.parallax || "0");
        img.style.translate = `0 ${(p * speed * 100 * -1).toFixed(2)}%`;
      });
      parallaxBusy = false;
    }

    const onParallaxScroll = () => {
      if (!parallaxBusy) {
        parallaxBusy = true;
        parallaxRaf = window.requestAnimationFrame(parallax);
      }
    };

    if (!reduced) {
      window.addEventListener("scroll", onParallaxScroll, { passive: true });
      parallax();
    }

    return () => {
      io?.disconnect();
      window.removeEventListener("scroll", sweep);
      window.removeEventListener("resize", sweep);
      window.clearTimeout(t1);
      window.clearTimeout(t2);

      if (!reduced && wordHeading) {
        window.removeEventListener("scroll", onWordScroll);
        window.removeEventListener("resize", wordsOnScroll);
        window.clearTimeout(wt1);
        window.clearTimeout(wt2);
        if (wordRaf) window.cancelAnimationFrame(wordRaf);
      }

      if (!reduced) {
        window.removeEventListener("scroll", onParallaxScroll);
        if (parallaxRaf) window.cancelAnimationFrame(parallaxRaf);
      }
    };
  }, [reduced]);
}
