"use client";

import { useRef } from "react";
import { serifFont } from "@/app/fonts";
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
      className="room-view imgreveal relative aspect-[21/10.5] max-[720px]:aspect-[4/4.6] overflow-hidden bg-ivory2"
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
        <figure key={i} className={i === activeIndex ? "on" : undefined}>
          <img
            src={room.img}
            alt={room.alt}
            className="w-full h-full object-cover"
            loading={i ? "lazy" : undefined}
          />
        </figure>
      ))}
      <span
        className={`${serifFont.className} room-count-shadow absolute z-[3] left-[26px] bottom-[22px] text-white text-[20px] tracking-[.14em]`}
        id="roomCount"
      >
        {`0${activeIndex + 1} — 0${rooms.length}`}
      </span>
      <div className="room-arrows absolute z-[3] right-[22px] bottom-[18px] flex gap-[10px]">
        <button
          id="roomPrev"
          type="button"
          className="w-[54px] h-[54px] rounded-full text-white grid place-items-center transition duration-[350ms]"
          aria-label="Previous room"
          onClick={handlePrev}
        >
          <ArrowLeft width={17} height={11} />
        </button>
        <button
          id="roomNext"
          type="button"
          className="w-[54px] h-[54px] rounded-full text-white grid place-items-center transition duration-[350ms]"
          aria-label="Next room"
          onClick={handleNext}
        >
          <ArrowRight width={17} height={11} />
        </button>
      </div>
    </div>
  );
}
