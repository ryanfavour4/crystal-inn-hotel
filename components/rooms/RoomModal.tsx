"use client";

import { useEffect, useRef } from "react";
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
      className={room ? "open" : undefined}
      role="dialog"
      aria-modal="true"
      aria-label="Room details"
    >
      <div className="scrim" id="roomScrim" onClick={onClose} />
      <div className="sheet" id="roomSheet">
        {room && (
          <>
            <div className="simg">
              <img src={room.img} alt={room.alt} />
              <button
                ref={closeBtnRef}
                className="x"
                id="roomClose"
                type="button"
                aria-label="Close room details"
                onClick={onClose}
              >
                ×
              </button>
            </div>
            <div className="stx">
              <div>
                <p className="note">
                  Room category 0{roomIndex + 1} · presentation placeholder
                </p>
                <h3>
                  {room.titlePrefix}
                  <em>{room.titleEm}</em>
                </h3>
                <p>{room.copy}</p>
                <p style={{ marginTop: "16px" }}>
                  Full details — bedding, view, bathroom and in-room amenities —
                  will be published here from the hotel&apos;s confirmed room
                  inventory. Nothing on this page is invented in the meantime.
                </p>
                <div style={{ marginTop: "30px" }}>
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
              <div className="facts">
                {ROOM_DETAIL_FACTS.map(([label, value]) => (
                  <div key={label}>
                    <span className="k">{label}</span>
                    <span className="v">{value}</span>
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
