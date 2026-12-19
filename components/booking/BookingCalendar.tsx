"use client";

import { useMemo } from "react";
import { serifFont } from "@/app/fonts";
import { ArrowLeft, ArrowRight } from "@/components/ui/ArrowIcons";
import { dOnly, fmt, nightsBetween, plural } from "@/utils/booking";

interface BookingCalendarProps {
  checkIn: Date | null;
  checkOut: Date | null;
  calOffset: number;
  onChangeOffset: (offset: number) => void;
  onPickDate: (date: Date) => void;
  onClear: () => void;
  onDone: () => void;
}

const DOW = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];

export function BookingCalendar({
  checkIn,
  checkOut,
  calOffset,
  onChangeOffset,
  onPickDate,
  onClear,
  onDone,
}: BookingCalendarProps) {
  const today = useMemo(() => dOnly(new Date()), []);
  const base = new Date(today.getFullYear(), today.getMonth() + calOffset, 1);
  const nextMonth = new Date(base.getFullYear(), base.getMonth() + 1, 1);
  const nights = nightsBetween(checkIn, checkOut);

  const hint = !checkIn
    ? "Choose your arrival date"
    : !checkOut
      ? "Now choose your departure"
      : `${plural(nights, "night")} selected`;

  const renderMonth = (m0: Date) => {
    const first = new Date(m0.getFullYear(), m0.getMonth(), 1);
    const start = (first.getDay() + 6) % 7;
    const total = new Date(m0.getFullYear(), m0.getMonth() + 1, 0).getDate();

    const blanks = Array.from({ length: start }, (_, i) => (
      <span key={`blank-${i}`} />
    ));

    const days = Array.from({ length: total }, (_, idx) => {
      const d = idx + 1;
      const date = new Date(m0.getFullYear(), m0.getMonth(), d);
      const t = date.getTime();
      let stateCls = "";
      if (checkIn && t === checkIn.getTime()) stateCls = "sel";
      else if (checkOut && t === checkOut.getTime()) stateCls = "sel";
      else if (
        checkIn &&
        checkOut &&
        t > checkIn.getTime() &&
        t < checkOut.getTime()
      ) {
        stateCls = "inrange";
      }
      const isPast = date < today;

      return (
        <button
          key={d}
          type="button"
          className={`h-[42px] w-[42px] justify-self-center text-[13.5px] font-medium relative rounded-full transition-[background,color] duration-200 enabled:hover:bg-ivory2 disabled:text-cal-disabled disabled:cursor-default${
            stateCls ? ` ${stateCls}` : ""
          }`}
          disabled={isPast}
          aria-label={fmt(date)}
          onClick={() => onPickDate(date)}
        >
          {d}
        </button>
      );
    });

    return (
      <div className="cal" key={`${m0.getFullYear()}-${m0.getMonth()}`}>
        <h4 className={`${serifFont.className} text-[21px] font-medium mb-[14px]`}>
          {m0.toLocaleDateString("en-GB", { month: "long", year: "numeric" })}
        </h4>
        <div className="grid grid-cols-7">
          {DOW.map((x) => (
            <span
              key={x}
              className="text-[9.5px] font-bold tracking-[.14em] text-faint text-center py-[6px] uppercase"
            >
              {x}
            </span>
          ))}
        </div>
        <div className="days grid grid-cols-7">
          {blanks}
          {days}
        </div>
      </div>
    );
  };

  return (
    <>
      <div className="flex justify-between items-center mb-5">
        <div>
          <p className={`${serifFont.className} text-[26px]`}>
            Your <em>dates</em>
          </p>
          <p className="text-[12px] text-muted tracking-[.06em]">{hint}</p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            id="calPrev"
            className="w-10 h-10 border border-line rounded-full grid place-items-center transition duration-300 enabled:hover:bg-ink enabled:hover:text-white disabled:opacity-30 disabled:cursor-default"
            aria-label="Previous month"
            disabled={calOffset === 0}
            onClick={() => onChangeOffset(Math.max(0, calOffset - 1))}
          >
            <ArrowLeft width={14} height={10} />
          </button>
          <button
            type="button"
            id="calNext"
            className="w-10 h-10 border border-line rounded-full grid place-items-center transition duration-300 enabled:hover:bg-ink enabled:hover:text-white disabled:opacity-30 disabled:cursor-default"
            aria-label="Next month"
            disabled={calOffset >= 10}
            onClick={() => onChangeOffset(Math.min(10, calOffset + 1))}
          >
            <ArrowRight width={14} height={10} />
          </button>
        </div>
      </div>
      <div className="grid grid-cols-2 max-[1020px]:grid-cols-1 gap-14">
        {renderMonth(base)}
        {renderMonth(nextMonth)}
      </div>
      <div className="mt-6 flex justify-between items-center gap-5 flex-wrap">
        <p className="text-[13px] text-muted tracking-[.04em]">
          {checkIn && checkOut ? (
            <>
              <b className="text-ink">{fmt(checkIn)}</b> →{" "}
              <b className="text-ink">{fmt(checkOut)}</b> ·{" "}
              {plural(nights, "night")}
            </>
          ) : (
            "Dates in the past can't be selected."
          )}
        </p>
        <div className="flex gap-[26px] items-center">
          <button
            type="button"
            className="textlink"
            id="calClear"
            onClick={onClear}
          >
            Clear
          </button>
          <button
            type="button"
            className="btn dark py-[14px] px-7"
            id="calDone"
            onClick={onDone}
          >
            Done
          </button>
        </div>
      </div>
    </>
  );
}
