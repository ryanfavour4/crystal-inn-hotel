"use client";

import { useRef } from "react";
import { ArrowLeft, ArrowRight } from "@/components/ui/ArrowIcons";
import type { Room } from "@/types/crystal";

interface RoomCarouselProps {
  rooms: Room[];
  activeIndex: number;
  onSelect: (index: number) => void;
}

export function RoomCarousel({
  rooms,
  activeIndex,
  onSelect,
}: RoomCarouselProps) {
  const touchStartX = useRef<number | null>(null);

  const handlePrev = () => {
    onSelect((activeIndex + rooms.length - 1) % rooms.length);
  };

  const handleNext = () => {
    onSelect((activeIndex + 1) % rooms.length);
  };

  return (
    <div
      className="room-view imgreveal"
      id="roomView"
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const delta = e.changedTouches[0].clientX - touchStartX.current;
        if (Math.abs(delta) > 48) {
          onSelect(
            (activeIndex + (delta < 0 ? 1 : rooms.length - 1)) % rooms.length
          );
        }
        touchStartX.current = null;
      }}
    >
      {rooms.map((room, i) => (
        <figure key={room.short} className={i === activeIndex ? "on" : undefined}>
          <img
            src={room.img}
            alt={room.alt}
            loading={i ? "lazy" : undefined}
          />
        </figure>
      ))}
      <span className="room-count" id="roomCount">
        0{activeIndex + 1} — 0{rooms.length}
      </span>
      <div className="room-arrows">
        <button
          id="roomPrev"
          type="button"
          aria-label="Previous room"
          onClick={handlePrev}
        >
          <ArrowLeft width={17} height={11} />
        </button>
        <button
          id="roomNext"
          type="button"
          aria-label="Next room"
          onClick={handleNext}
        >
          <ArrowRight width={17} height={11} />
        </button>
      </div>
    </div>
  );
}
