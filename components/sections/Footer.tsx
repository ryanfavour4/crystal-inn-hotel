"use client";

import { useSyncExternalStore } from "react";
import { sansFont, serifFont } from "@/app/fonts";

const noopSubscribe = () => () => {};
const getClientYear = () => String(new Date().getFullYear());
const getServerYear = () => "";

export function Footer() {
  const year = useSyncExternalStore(
    noopSubscribe,
    getClientYear,
    getServerYear
  );

  return (
    <footer className="bg-footer-bg text-footer-text pt-[clamp(70px,9vw,110px)] container-pad overflow-hidden">
      <div className="max-w-[1440px] mx-auto grid grid-cols-[2fr_1fr_1fr_1.2fr] max-[1020px]:grid-cols-2 gap-[clamp(36px,6vw,90px)]">
        <div>
          <span
            className={`${serifFont.className} wordmark text-ivory text-[30px]`}
          >
            CRYSTAL<small className={sansFont.className}>HOTELS</small>
          </span>
          <p
            className={`${serifFont.className} text-[24px] leading-[1.4] text-footer-muted mt-[26px] max-w-[340px] italic`}
          >
            Contemporary design, thoughtful service, and serene surroundings.
          </p>
        </div>
        <div>
          <h5 className="text-[10px] tracking-[.3em] uppercase text-footer-dim mb-[22px]">
            Explore
          </h5>
          <ul className="list-none">
            <li className="mb-1">
              <a
                className="inline-block py-[7px] text-[14px] text-footer-text transition-colors duration-300 hover:text-white"
                href="#rooms"
              >
                Rooms &amp; Suites
              </a>
            </li>
            <li className="mb-1">
              <a
                className="inline-block py-[7px] text-[14px] text-footer-text transition-colors duration-300 hover:text-white"
                href="#dining"
              >
                Dining
              </a>
            </li>
            <li className="mb-1">
              <a
                className="inline-block py-[7px] text-[14px] text-footer-text transition-colors duration-300 hover:text-white"
                href="#experiences"
              >
                Experiences
              </a>
            </li>
            <li className="mb-1">
              <a
                className="inline-block py-[7px] text-[14px] text-footer-text transition-colors duration-300 hover:text-white"
                href="#location"
              >
                Location
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h5 className="text-[10px] tracking-[.3em] uppercase text-footer-dim mb-[22px]">
            Hotel
          </h5>
          <ul className="list-none">
            <li className="mb-1">
              <a
                className="inline-block py-[7px] text-[14px] text-footer-text transition-colors duration-300 hover:text-white"
                href="#about"
              >
                About Crystal
              </a>
            </li>
            <li className="mb-1">
              <span className="inline-block py-[7px] text-[14px] text-footer-text">
                Privacy Policy{" "}
                <span className="inline-block py-[7px] text-footer-dim text-[12px]">
                  · to follow
                </span>
              </span>
            </li>
            <li className="mb-1">
              <span className="inline-block py-[7px] text-[14px] text-footer-text">
                Terms &amp; Conditions{" "}
                <span className="inline-block py-[7px] text-footer-dim text-[12px]">
                  · to follow
                </span>
              </span>
            </li>
          </ul>
        </div>
        <div>
          <h5 className="text-[10px] tracking-[.3em] uppercase text-footer-dim mb-[22px]">
            Contact
          </h5>
          <ul className="list-none">
            <li className="mb-1">
              <span className="inline-block py-[7px] text-[14px] text-footer-text">
                Address{" "}
                <span className="inline-block py-[7px] text-footer-dim text-[12px]">
                  · to be confirmed
                </span>
              </span>
            </li>
            <li className="mb-1">
              <span className="inline-block py-[7px] text-[14px] text-footer-text">
                Reservations{" "}
                <span className="inline-block py-[7px] text-footer-dim text-[12px]">
                  · to be confirmed
                </span>
              </span>
            </li>
            <li className="mb-1">
              <span className="inline-block py-[7px] text-[14px] text-footer-text">
                Email{" "}
                <span className="inline-block py-[7px] text-footer-dim text-[12px]">
                  · to be confirmed
                </span>
              </span>
            </li>
            <li className="mb-1">
              <span className="inline-block py-[7px] text-[14px] text-footer-text">
                Instagram{" "}
                <span className="inline-block py-[7px] text-footer-dim text-[12px]">
                  · to be confirmed
                </span>
              </span>
            </li>
          </ul>
        </div>
      </div>
      <div
        className={`${serifFont.className} giant font-light text-center select-none whitespace-nowrap`}
        aria-hidden="true"
      >
        CRYSTAL
      </div>
      <div className="foot-bar max-w-[1440px] mx-auto pt-6 pb-[calc(26px+env(safe-area-inset-bottom,0px))] flex justify-between gap-[18px] flex-wrap text-[11.5px] tracking-[.08em] text-footer-dim relative z-[2] bg-footer-bg">
        <span>
          © <span id="year">{year}</span> Crystal Hotels. All rights reserved.
        </span>
        <span>
          Photography shown for design presentation, to be replaced with the
          property&apos;s own.
        </span>
        <a className="py-2" href="#top">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
