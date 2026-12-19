"use client";

import { useEffect, useRef, useState } from "react";
import { serifFont } from "@/app/fonts";
import { ROOMS } from "@/data/rooms";
import { RoomCarousel } from "@/components/rooms/RoomCarousel";
import { ArrowRight } from "@/components/ui/ArrowIcons";

interface RoomsProps {
  reduced: boolean;
  onExploreRoom: (index: number) => void;
}

export function Rooms({ reduced, onExploreRoom }: RoomsProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const metaRef = useRef<HTMLDivElement>(null);
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    if (!reduced && metaRef.current) {
      metaRef.current.animate(
        [
          { opacity: 0, transform: "translateY(16px)" },
          { opacity: 1, transform: "none" },
        ],
        { duration: 650, easing: "cubic-bezier(.22,1,.36,1)" }
      );
    }
  }, [activeIndex, reduced]);

  const currentRoom = ROOMS[activeIndex];

  return (
    <section className="relative bg-white section-wrap" id="rooms">
      <div className="max-w-[1440px] mx-auto flex justify-between items-end gap-[50px] flex-wrap">
        <div className="reveal">
          <p className="label-caps sec-label">Rooms &amp; Suites</p>
          <h2
            className={`${serifFont.className} font-light text-[clamp(42px,6vw,84px)] leading-[1.02] tracking-[-.01em] mt-6`}
          >
            Elegance in
            <br />
            <em>every detail.</em>
          </h2>
        </div>
        <p className="reveal text-[16.5px] leading-[1.75] text-muted max-w-[480px]">
          Discover beautifully designed rooms and suites, created for comfort,
          relaxation and an exceptional stay.
        </p>
      </div>
      <div className="max-w-[1440px] mt-[clamp(46px,6vw,80px)] mx-auto">
        <RoomCarousel
          rooms={ROOMS}
          activeIndex={activeIndex}
          onSelect={setActiveIndex}
        />
        <div
          className="grid grid-cols-[auto_1fr_auto] max-[720px]:grid-cols-1 gap-[clamp(24px,5vw,80px)] max-[720px]:gap-[14px] pt-[34px] px-1 items-start"
          id="roomMeta"
          ref={metaRef}
        >
          <div
            className={`${serifFont.className} text-[64px] max-[720px]:text-[40px] font-light text-stone leading-[.9]`}
          >
            {`0${activeIndex + 1}`}
          </div>
          <div>
            <p className="text-[15.5px] leading-[1.7] tracking-[.1em] text-faint uppercase font-semibold">
              {`Room category 0${activeIndex + 1} · presentation placeholder`}
            </p>
            <h3
              className={`${serifFont.className} font-normal text-[clamp(30px,3.4vw,46px)] leading-[1.08] mt-2 mb-3`}
            >
              {currentRoom.titlePrefix}
              <em>{currentRoom.titleEm}</em>
            </h3>
            <p className="text-muted leading-[1.7] text-[15.5px] max-w-[560px]">
              {currentRoom.copy}
            </p>
            <div className="flex gap-0 mt-5 flex-wrap">
              <div className="pr-7 mr-7 border-r border-line">
                <p className="text-[9.5px] leading-[1.7] font-bold tracking-[.24em] text-faint uppercase">
                  Sleeps
                </p>
                <p className={`${serifFont.className} text-[19px] leading-[1.7] mt-1`}>
                  To confirm
                </p>
              </div>
              <div className="pr-7 mr-7 border-r border-line">
                <p className="text-[9.5px] leading-[1.7] font-bold tracking-[.24em] text-faint uppercase">
                  Size
                </p>
                <p className={`${serifFont.className} text-[19px] leading-[1.7] mt-1`}>
                  To confirm
                </p>
              </div>
              <div>
                <p className="text-[9.5px] leading-[1.7] font-bold tracking-[.24em] text-faint uppercase">
                  Rate
                </p>
                <p className={`${serifFont.className} text-[19px] leading-[1.7] mt-1`}>
                  On enquiry
                </p>
              </div>
            </div>
          </div>
          <button
            className="textlink"
            id="exploreRoom"
            type="button"
            onClick={() => onExploreRoom(activeIndex)}
          >
            Explore room <ArrowRight width={15} height={10} />
          </button>
        </div>
        <div
          className="room-tabs flex gap-3 mt-11"
          id="roomTabs"
          role="tablist"
          aria-label="Room categories"
        >
          {ROOMS.map((room, i) => {
            const isOn = i === activeIndex;
            return (
              <button
                key={room.short}
                type="button"
                role="tab"
                className={`flex-1 text-left pt-4 px-[2px] pb-[14px] border-t border-line relative text-[11px] font-bold tracking-[.2em] uppercase transition-colors duration-300 min-h-[52px] ${
                  isOn ? "on text-ink" : "text-faint"
                }`}
                aria-selected={isOn}
                onClick={() => setActiveIndex(i)}
              >
                {`Placeholder 0${i + 1}`}
                <span
                  className={`${serifFont.className} block text-[19px] max-[720px]:text-[15px] tracking-normal normal-case font-medium mt-[5px] text-inherit`}
                >
                  {room.short}
                </span>
              </button>
            );
          })}
        </div>
        <p className="note-caps mt-[26px]">
          Room names, sizes and rates will be published once confirmed by the
          hotel
        </p>
      </div>
    </section>
  );
}
