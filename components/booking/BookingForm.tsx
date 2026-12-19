"use client";

import { useRef } from "react";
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

  return (
    <div className="booking">
      <form id="bookForm" noValidate onSubmit={handleSubmit}>
        <div className="book-grid">
          <button
            type="button"
            className={`field${popKind === "dates" ? " active" : ""}`}
            id="fIn"
            aria-expanded={popKind === "dates"}
            onClick={() => onTogglePop("dates")}
          >
            <span className="k">Check-in</span>
            <span className="v" id="vIn">
              {stay.checkIn ? fmt(stay.checkIn) : "Select date"}
            </span>
            <span className="s" id="sIn">
              {stay.checkIn
                ? stay.checkIn.toLocaleDateString("en-GB", { weekday: "long" })
                : "Arrival"}
            </span>
          </button>
          <button
            type="button"
            className={`field${popKind === "dates" ? " active" : ""}`}
            id="fOut"
            aria-expanded={popKind === "dates"}
            onClick={() => onTogglePop("dates")}
          >
            <span className="k">Check-out</span>
            <span className="v" id="vOut">
              {stay.checkOut ? fmt(stay.checkOut) : "Select date"}
            </span>
            <span className="s" id="sOut">
              {stay.checkOut
                ? stay.checkOut.toLocaleDateString("en-GB", {
                    weekday: "long",
                  }) + (nights ? ` · ${plural(nights, "night")}` : "")
                : "Departure"}
            </span>
          </button>
          <button
            type="button"
            className={`field${popKind === "guests" ? " active" : ""}`}
            id="fGuests"
            aria-expanded={popKind === "guests"}
            onClick={() => onTogglePop("guests")}
          >
            <span className="k">Guests</span>
            <span className="v" id="vGuests">
              {plural(totalGuests, "guest")}
            </span>
            <span className="s" id="sGuests">
              {plural(stay.adults, "adult")}
              {formatChildrenSummary(stay.children)}
            </span>
          </button>
          <button
            type="button"
            className={`field${popKind === "guests" ? " active" : ""}`}
            id="fRooms"
            aria-expanded={popKind === "guests"}
            onClick={() => onTogglePop("guests")}
          >
            <span className="k">Rooms</span>
            <span className="v" id="vRooms">
              {plural(stay.rooms, "room")}
            </span>
            <span className="s">Accommodation</span>
          </button>
          <button type="submit" id="checkBtn">
            Check availability
          </button>
        </div>

        <div className={`book-pop${popKind ? " open" : ""}`} id="bookPop">
          <div className="pop-inner" id="popInner">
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
          className={resultKind ? "show" : undefined}
          role="status"
        >
          {resultKind === "missing-dates" && (
            <div>
              <p className="r1">
                Choose your <em>dates first.</em>
              </p>
              <p className="r2">
                Select an arrival and a departure above, and we will prepare your
                stay.
              </p>
            </div>
          )}
          {resultKind === "ready" && stay.checkIn && stay.checkOut && (
            <>
              <div>
                <p className="r1">
                  {plural(nights, "night")} at Crystal —{" "}
                  <em>
                    {fmtShort(stay.checkIn)} to {fmtShort(stay.checkOut)}.
                  </em>
                </p>
                <p className="r2">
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
