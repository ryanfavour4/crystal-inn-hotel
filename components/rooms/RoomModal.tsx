"use client";

import { useEffect, useRef } from "react";
import { serifFont } from "@/app/fonts";
import type { Room } from "@/types/crystal";

interface RoomModalProps {
  room: Room | null;
  roomIndex: number;
  onClose: () => void;
  onBookClick: () => void;
}

const ROOM_DETAIL_FACTS: Array<[string, string]> = [
  ["Sleeps", "To be confirmed"],
  ["Size", "To be confirmed"],
  ["Bedding", "To be confirmed"],
  ["View", "To be confirmed"],
  ["Rate", "On enquiry"],
];

export function RoomModal({
  room,
  roomIndex,
  onClose,
  onBookClick,
}: RoomModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (room) {
      closeBtnRef.current?.focus();
    }
  }, [room]);

  return (
    <div
      id="roomModal"
      className={`fixed inset-0 z-[170] ${room ? "open block" : "hidden"}`}
      role="dialog"
      aria-modal="true"
      aria-label="Room details"
    >
      <div className="scrim absolute inset-0" id="roomScrim" onClick={onClose} />
      <div
        className="sheet absolute inset-x-0 bottom-0 max-h-[92svh] overflow-y-auto bg-ivory"
        id="roomSheet"
      >
        {room && (
          <>
            <div className="h-[min(52svh,520px)] overflow-hidden relative">
              <img
                src={room.img}
                alt={room.alt}
                className="w-full h-full object-cover"
              />
              <button
                ref={closeBtnRef}
                className="absolute top-[18px] right-[18px] z-[2] bg-ivory rounded-full w-[50px] h-[50px] text-[26px] leading-none font-light"
                id="roomClose"
                type="button"
                aria-label="Close room details"
                onClick={onClose}
              >
                ×
              </button>
            </div>
            <div className="max-w-[1100px] mx-auto pt-11 container-pad pb-[calc(50px+env(safe-area-inset-bottom,0px))] grid grid-cols-[1.6fr_1fr] max-[720px]:grid-cols-1 gap-[clamp(30px,6vw,80px)]">
              <div>
                <p className="note-caps">
                  {`Room category 0${roomIndex + 1} · presentation placeholder`}
                </p>
                <h3
                  className={`${serifFont.className} font-normal text-[clamp(34px,4.5vw,54px)] leading-[1.05] mt-3 mb-4`}
                >
                  {room.titlePrefix}
                  <em>{room.titleEm}</em>
                </h3>
                <p className="text-muted leading-[1.75] text-[15.5px]">
                  {room.copy}
                </p>
                <p className="text-muted leading-[1.75] text-[15.5px] mt-4">
                  Full details — bedding, view, bathroom and in-room amenities —
                  will be published here from the hotel&apos;s confirmed room
                  inventory. Nothing on this page is invented in the meantime.
                </p>
                <div className="mt-[30px]">
                  <button
                    className="btn dark"
                    id="roomBook"
                    type="button"
                    onClick={() => {
                      onClose();
                      onBookClick();
                    }}
                  >
                    Check your dates
                  </button>
                </div>
              </div>
              <div>
                {ROOM_DETAIL_FACTS.map(([label, value]) => (
                  <div
                    key={label}
                    className="flex justify-between gap-5 py-[15px] border-t border-line text-[14px]"
                  >
                    <span className="text-[10px] font-bold tracking-[.22em] uppercase text-faint pt-[3px]">
                      {label}
                    </span>
                    <span className={`${serifFont.className} text-[19px] text-right`}>
                      {value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
