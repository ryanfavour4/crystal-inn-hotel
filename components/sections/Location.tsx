"use client";

import { useState } from "react";
import { serifFont } from "@/app/fonts";
import { ArrowRight } from "@/components/ui/ArrowIcons";

const LOCATION_ROWS: Array<[string, string]> = [
  ["Address", "7 Osuolale Street, Olambe, Akute"],
  ["Nearby", "Beside Zefa Microfinance Bank"],
  ["Area", "Ifo, Ogun State"],
];

export function Location() {
  const [showNote, setShowNote] = useState(false);

  return (
    <section
      className="loc relative grid grid-cols-2 max-[720px]:grid-cols-1 min-h-[86svh] max-[720px]:min-h-0"
      id="location"
    >
      <div className="ph overflow-hidden relative max-[720px]:h-[58svh]">
        <img
          src="/images/location.jpg"
          alt="The city waterfront at golden hour"
          loading="lazy"
          data-parallax="0.07"
        />
      </div>
      <div className="flex flex-col justify-center py-[clamp(70px,9vw,130px)] px-[clamp(28px,6vw,100px)]">
        <p className="label-caps sec-label reveal">Location</p>
        <h2
          className={`${serifFont.className} reveal font-light text-[clamp(42px,6vw,84px)] leading-[1.02] tracking-[-.01em] mt-6 mb-5`}
        >
          In the city,
          <br />
          <em>apart from it.</em>
        </h2>
        <p className="reveal text-[16.5px] leading-[1.75] text-muted max-w-[480px]">
          Crystal sits within easy reach of the city&apos;s business, dining and
          cultural life — and far enough from its noise to feel like a retreat.
        </p>
        <div className="reveal mt-[38px] mb-10">
          {LOCATION_ROWS.map(([label, value]) => (
            <div
              key={label}
              className="flex justify-between gap-6 py-[17px] border-t border-line text-[14px] last:border-b"
            >
              <span className="text-[10px] font-bold tracking-[.24em] uppercase text-faint pt-[3px]">
                {label}
              </span>
              <span className={`${serifFont.className} text-[20px] text-right`}>
                {value}
              </span>
            </div>
          ))}
        </div>
        <div className="reveal">
          <button
            className="btn dark"
            id="locBtn"
            type="button"
            onClick={() => setShowNote(true)}
          >
            View location <ArrowRight />
          </button>
          <p className="note-caps mt-[18px] min-h-4" id="locNote">
            {showNote
              ? "7 Osuolale Street, beside Zefa Microfinance Bank, Olambe, Akute, Ifo, Ogun State."
              : ""}
          </p>
        </div>
      </div>
    </section>
  );
}
