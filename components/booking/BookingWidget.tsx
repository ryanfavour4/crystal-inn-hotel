"use client";

import { ArrowRight } from "@/components/ui/ArrowIcons";
import type { BookingPopKind, StayState } from "@/types/crystal";
import { fmtShort, plural } from "@/utils/booking";
import { BookingForm } from "@/components/booking/BookingForm";

interface BookingWidgetProps {
  stay: StayState;
  calOffset: number;
  popKind: BookingPopKind;
  resultKind: "missing-dates" | "ready" | null;
  reduced: boolean;
  onOpenMobileModal: () => void;
  onTogglePop: (kind: "dates" | "guests") => void;
  onOpenDates: () => void;
  onClosePop: () => void;
  onChangeOffset: (offset: number) => void;
  onPickDate: (date: Date) => void;
  onClearDates: () => void;
  onUpdateGuests: (key: "adults" | "children" | "rooms", delta: number) => void;
  onSubmit: () => void;
}

export function BookingWidget({
  stay,
  calOffset,
  popKind,
  resultKind,
  reduced,
  onOpenMobileModal,
  onTogglePop,
  onOpenDates,
  onClosePop,
  onChangeOffset,
  onPickDate,
  onClearDates,
  onUpdateGuests,
  onSubmit,
}: BookingWidgetProps) {
  const totalGuests = stay.adults + stay.children;
  const mobileSummary =
    stay.checkIn && stay.checkOut
      ? `${fmtShort(stay.checkIn)} → ${fmtShort(stay.checkOut)} · ${plural(
          totalGuests,
          "guest"
        )}`
      : "Select your dates";

  return (
    <div className="booking-wrap" id="booking">
      <div id="mobileBook">
        <button
          id="mobileBookBtn"
          type="button"
          aria-haspopup="dialog"
          onClick={onOpenMobileModal}
        >
          <span>
            <span className="k">Reservations</span>
            <span
              className="v"
              id="mobileSummary"
              style={{ display: "block" }}
            >
              {mobileSummary}
            </span>
          </span>
          <span className="go">
            <ArrowRight width={18} height={12} />
          </span>
        </button>
      </div>
      <div id="desktopBook">
        <BookingForm
          stay={stay}
          calOffset={calOffset}
          popKind={popKind}
          resultKind={resultKind}
          reduced={reduced}
          onTogglePop={onTogglePop}
          onOpenDates={onOpenDates}
          onClosePop={onClosePop}
          onChangeOffset={onChangeOffset}
          onPickDate={onPickDate}
          onClearDates={onClearDates}
          onUpdateGuests={onUpdateGuests}
          onSubmit={onSubmit}
        />
      </div>
    </div>
  );
}
