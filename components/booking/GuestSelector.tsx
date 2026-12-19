"use client";

import { serifFont } from "@/app/fonts";
import { plural } from "@/utils/booking";

interface GuestSelectorProps {
  adults: number;
  childrenCount: number;
  rooms: number;
  onUpdate: (key: "adults" | "children" | "rooms", delta: number) => void;
  onDone: () => void;
}

export function GuestSelector({
  adults,
  childrenCount,
  rooms,
  onUpdate,
  onDone,
}: GuestSelectorProps) {
  const renderRow = (
    key: "adults" | "children" | "rooms",
    title: string,
    sub: string,
    value: number,
    min: number,
    max: number
  ) => (
    <div
      className="flex justify-between items-center py-4 border-b border-line-soft"
      key={key}
    >
      <div>
        <b className={`${serifFont.className} text-[22px] font-medium block`}>
          {title}
        </b>
        <span className="text-[12px] text-muted">{sub}</span>
      </div>
      <div className="flex items-center gap-4">
        <button
          type="button"
          className="w-10 h-10 border border-line rounded-full text-[18px] grid place-items-center transition duration-300 enabled:hover:bg-ink enabled:hover:text-white disabled:opacity-30"
          aria-label={`Fewer ${title.toLowerCase()}`}
          disabled={value <= min}
          onClick={() => onUpdate(key, -1)}
        >
          −
        </button>
        <output className={`${serifFont.className} text-[24px] min-w-[22px] text-center`}>
          {value}
        </output>
        <button
          type="button"
          className="w-10 h-10 border border-line rounded-full text-[18px] grid place-items-center transition duration-300 enabled:hover:bg-ink enabled:hover:text-white disabled:opacity-30"
          aria-label={`More ${title.toLowerCase()}`}
          disabled={value >= max}
          onClick={() => onUpdate(key, 1)}
        >
          +
        </button>
      </div>
    </div>
  );

  return (
    <>
      <div className="flex justify-between items-center mb-5">
        <div>
          <p className={`${serifFont.className} text-[26px]`}>
            Guests &amp; <em>rooms</em>
          </p>
          <p className="text-[12px] text-muted tracking-[.06em]">
            Tell us who is coming
          </p>
        </div>
      </div>
      <div className="grid grid-cols-2 max-[720px]:grid-cols-1 gap-y-5 gap-x-16 max-w-[720px]">
        {renderRow("adults", "Adults", "Ages 13 and above", adults, 1, 8)}
        {renderRow("rooms", "Rooms", "Accommodation", rooms, 1, 5)}
        {renderRow("children", "Children", "Ages 0 – 12", childrenCount, 0, 6)}
      </div>
      <div className="mt-6 flex justify-between items-center gap-5 flex-wrap">
        <p className="text-[13px] text-muted tracking-[.04em]">
          <b className="text-ink">{plural(adults + childrenCount, "guest")}</b>{" "}
          in <b className="text-ink">{plural(rooms, "room")}</b>
        </p>
        <button
          type="button"
          className="btn dark py-[14px] px-7"
          id="gDone"
          onClick={onDone}
        >
          Done
        </button>
      </div>
    </>
  );
}
