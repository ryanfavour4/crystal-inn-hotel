"use client";

import { serifFont } from "@/app/fonts";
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
    <div
      className="relative z-20 container-pad -mt-[58px] max-[720px]:-mt-[46px] max-[720px]:px-4"
      id="booking"
    >
      <div id="mobileBook" className="hidden mobile-book-shadow bg-white p-2">
        <button
          id="mobileBookBtn"
          type="button"
          className="w-full flex justify-between items-center gap-4 py-4 px-[14px] text-left"
          aria-haspopup="dialog"
          onClick={onOpenMobileModal}
        >
          <span>
            <span className="text-[10px] font-bold tracking-[.28em] text-faint uppercase">
              Reservations
            </span>
            <span
              className={`${serifFont.className} block text-[21px] mt-[5px] leading-[1.15]`}
              id="mobileSummary"
            >
              {mobileSummary}
            </span>
          </span>
          <span className="bg-ink text-ivory w-[52px] h-[52px] rounded-full grid place-items-center flex-none">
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
