"use client";

import { useRef } from "react";
import { serifFont } from "@/app/fonts";
import type { BookingPopKind, StayState } from "@/types/crystal";
import {
  fmt,
  fmtShort,
  formatChildrenSummary,
  nightsBetween,
  plural,
} from "@/utils/booking";
import { BookingCalendar } from "@/components/booking/BookingCalendar";
import { GuestSelector } from "@/components/booking/GuestSelector";

interface BookingFormProps {
  stay: StayState;
  calOffset: number;
  popKind: BookingPopKind;
  resultKind: "missing-dates" | "ready" | null;
  reduced: boolean;
  onTogglePop: (kind: "dates" | "guests") => void;
  onOpenDates: () => void;
  onClosePop: () => void;
  onChangeOffset: (offset: number) => void;
  onPickDate: (date: Date) => void;
  onClearDates: () => void;
  onUpdateGuests: (key: "adults" | "children" | "rooms", delta: number) => void;
  onSubmit: () => void;
}

const FIELD_BASE =
  "field pt-[22px] pb-5 px-[26px] max-[720px]:pt-[18px] max-[720px]:pb-4 max-[720px]:px-[18px] text-left border-r border-line-soft max-[1020px]:border-b relative transition-colors duration-300 w-full";

export function BookingForm({
  stay,
  calOffset,
  popKind,
  resultKind,
  reduced,
  onTogglePop,
  onOpenDates,
  onClosePop,
  onChangeOffset,
  onPickDate,
  onClearDates,
  onUpdateGuests,
  onSubmit,
}: BookingFormProps) {
  const resultRef = useRef<HTMLDivElement>(null);
  const nights = nightsBetween(stay.checkIn, stay.checkOut);
  const totalGuests = stay.adults + stay.children;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit();
    window.requestAnimationFrame(() => {
      resultRef.current?.scrollIntoView({
        behavior: reduced ? "auto" : "smooth",
        block: "nearest",
      });
    });
  };

  const datesFieldClass = `${FIELD_BASE} ${
    popKind === "dates" ? "active bg-field-active" : "hover:bg-field-hover"
  }`;
  const guestsFieldClass = `${FIELD_BASE} ${
    popKind === "guests" ? "active bg-field-active" : "hover:bg-field-hover"
  }`;

  return (
    <div className="booking max-w-[1240px] mx-auto bg-white booking-shadow">
      <form id="bookForm" noValidate onSubmit={handleSubmit}>
        <div className="grid grid-cols-[1.15fr_1.15fr_1fr_.8fr_auto] max-[1020px]:grid-cols-2">
          <button
            type="button"
            className={datesFieldClass}
            id="fIn"
            aria-expanded={popKind === "dates"}
            onClick={() => onTogglePop("dates")}
          >
            <span className="text-[10px] font-bold tracking-[.28em] text-faint uppercase block mb-2">
              Check-in
            </span>
            <span
              className={`${serifFont.className} text-[23px] max-[720px]:text-[19px] leading-[1.1] block whitespace-nowrap`}
              id="vIn"
            >
              {stay.checkIn ? fmt(stay.checkIn) : "Select date"}
            </span>
            <span
              className="text-[11.5px] text-muted block mt-[3px] tracking-[.04em]"
              id="sIn"
            >
              {stay.checkIn
                ? stay.checkIn.toLocaleDateString("en-GB", { weekday: "long" })
                : "Arrival"}
            </span>
          </button>
          <button
            type="button"
            className={datesFieldClass}
            id="fOut"
            aria-expanded={popKind === "dates"}
            onClick={() => onTogglePop("dates")}
          >
            <span className="text-[10px] font-bold tracking-[.28em] text-faint uppercase block mb-2">
              Check-out
            </span>
            <span
              className={`${serifFont.className} text-[23px] max-[720px]:text-[19px] leading-[1.1] block whitespace-nowrap`}
              id="vOut"
            >
              {stay.checkOut ? fmt(stay.checkOut) : "Select date"}
            </span>
            <span
              className="text-[11.5px] text-muted block mt-[3px] tracking-[.04em]"
              id="sOut"
            >
              {stay.checkOut
                ? stay.checkOut.toLocaleDateString("en-GB", {
                    weekday: "long",
                  }) + (nights ? ` · ${plural(nights, "night")}` : "")
                : "Departure"}
            </span>
          </button>
          <button
            type="button"
            className={guestsFieldClass}
            id="fGuests"
            aria-expanded={popKind === "guests"}
            onClick={() => onTogglePop("guests")}
          >
            <span className="text-[10px] font-bold tracking-[.28em] text-faint uppercase block mb-2">
              Guests
            </span>
            <span
              className={`${serifFont.className} text-[23px] max-[720px]:text-[19px] leading-[1.1] block whitespace-nowrap`}
              id="vGuests"
            >
              {plural(totalGuests, "guest")}
            </span>
            <span
              className="text-[11.5px] text-muted block mt-[3px] tracking-[.04em]"
              id="sGuests"
            >
              {plural(stay.adults, "adult")}
              {formatChildrenSummary(stay.children)}
            </span>
          </button>
          <button
            type="button"
            className={guestsFieldClass}
            id="fRooms"
            aria-expanded={popKind === "guests"}
            onClick={() => onTogglePop("guests")}
          >
            <span className="text-[10px] font-bold tracking-[.28em] text-faint uppercase block mb-2">
              Rooms
            </span>
            <span
              className={`${serifFont.className} text-[23px] max-[720px]:text-[19px] leading-[1.1] block whitespace-nowrap`}
              id="vRooms"
            >
              {plural(stay.rooms, "room")}
            </span>
            <span className="text-[11.5px] text-muted block mt-[3px] tracking-[.04em]">
              Accommodation
            </span>
          </button>
          <button
            type="submit"
            id="checkBtn"
            className="bg-ink text-ivory px-[38px] max-[1020px]:col-span-full max-[1020px]:p-5 max-[1020px]:justify-center text-[11.5px] font-bold tracking-[.22em] uppercase flex items-center gap-3 transition-colors duration-[400ms] hover:bg-bronze"
          >
            Check availability
          </button>
        </div>

        <div
          className={`book-pop border-t border-line-soft${popKind ? " open" : ""}`}
          id="bookPop"
        >
          <div
            className="pt-[30px] px-[34px] pb-[34px] max-[720px]:pt-6 max-[720px]:px-5 max-[720px]:pb-7"
            id="popInner"
          >
            {popKind === "dates" && (
              <BookingCalendar
                checkIn={stay.checkIn}
                checkOut={stay.checkOut}
                calOffset={calOffset}
                onChangeOffset={onChangeOffset}
                onPickDate={onPickDate}
                onClear={onClearDates}
                onDone={onClosePop}
              />
            )}
            {popKind === "guests" && (
              <GuestSelector
                adults={stay.adults}
                childrenCount={stay.children}
                rooms={stay.rooms}
                onUpdate={onUpdateGuests}
                onDone={onClosePop}
              />
            )}
          </div>
        </div>

        <div
          id="bookResult"
          ref={resultRef}
          className={`border-t border-line-soft bg-result-bg py-[26px] px-[34px] max-[720px]:py-6 max-[720px]:px-5${
            resultKind ? " show gap-7 items-center justify-between flex-wrap" : ""
          }`}
          role="status"
        >
          {resultKind === "missing-dates" && (
            <div>
              <p className={`${serifFont.className} text-[27px] leading-[1.2]`}>
                Choose your <em>dates first.</em>
              </p>
              <p className="text-[13px] text-muted mt-[6px] max-w-[560px] leading-[1.6]">
                Select an arrival and a departure above, and we will prepare your
                stay.
              </p>
            </div>
          )}
          {resultKind === "ready" && stay.checkIn && stay.checkOut && (
            <>
              <div>
                <p className={`${serifFont.className} text-[27px] leading-[1.2]`}>
                  {plural(nights, "night")} at Crystal —{" "}
                  <em>
                    {fmtShort(stay.checkIn)} to {fmtShort(stay.checkOut)}.
                  </em>
                </p>
                <p className="text-[13px] text-muted mt-[6px] max-w-[560px] leading-[1.6]">
                  {plural(totalGuests, "guest")} · {plural(stay.rooms, "room")}.
                  Online reservations aren&apos;t connected yet, so we
                  won&apos;t pretend to check availability or take a booking
                  here. This interface is ready to connect to the hotel&apos;s
                  reservation system — once it is, live rooms and rates will
                  appear at exactly this step.
                </p>
              </div>
              <button
                type="button"
                className="textlink"
                id="adjustBtn"
                onClick={onOpenDates}
              >
                Adjust dates
              </button>
            </>
          )}
        </div>
      </form>
    </div>
  );
}
