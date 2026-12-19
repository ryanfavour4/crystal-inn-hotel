"use client";

import { useMemo } from "react";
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
      let cls = "";
      if (checkIn && t === checkIn.getTime()) cls = "sel";
      else if (checkOut && t === checkOut.getTime()) cls = "sel";
      else if (checkIn && checkOut && t > checkIn.getTime() && t < checkOut.getTime()) {
        cls = "inrange";
      }
      const isPast = date < today;

      return (
        <button
          key={d}
          type="button"
          className={cls || undefined}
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
        <h4>
          {m0.toLocaleDateString("en-GB", { month: "long", year: "numeric" })}
        </h4>
        <div className="dow">
          {DOW.map((x) => (
            <span key={x}>{x}</span>
          ))}
        </div>
        <div className="days">
          {blanks}
          {days}
        </div>
      </div>
    );
  };

  return (
    <>
      <div className="pop-head">
        <div>
          <p className="t">
            Your <em>dates</em>
          </p>
          <p className="hint">{hint}</p>
        </div>
        <div className="cal-nav">
          <button
            type="button"
            id="calPrev"
            aria-label="Previous month"
            disabled={calOffset === 0}
            onClick={() => onChangeOffset(Math.max(0, calOffset - 1))}
          >
            <ArrowLeft width={14} height={10} />
          </button>
          <button
            type="button"
            id="calNext"
            aria-label="Next month"
            disabled={calOffset >= 10}
            onClick={() => onChangeOffset(Math.min(10, calOffset + 1))}
          >
            <ArrowRight width={14} height={10} />
          </button>
        </div>
      </div>
      <div className="cals">
        {renderMonth(base)}
        {renderMonth(nextMonth)}
      </div>
      <div className="pop-done">
        <p className="sum">
          {checkIn && checkOut ? (
            <>
              <b>{fmt(checkIn)}</b> → <b>{fmt(checkOut)}</b> ·{" "}
              {plural(nights, "night")}
            </>
          ) : (
            "Dates in the past can't be selected."
          )}
        </p>
        <div style={{ display: "flex", gap: "26px", alignItems: "center" }}>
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
            className="btn dark"
            id="calDone"
            style={{ padding: "14px 28px" }}
            onClick={onDone}
          >
            Done
          </button>
        </div>
      </div>
    </>
  );
}
