"use client";

import { useEffect, useRef, useState } from "react";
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
    <section className="rooms wrap" id="rooms">
      <div className="rooms-head">
        <div className="reveal">
          <p className="label sec-label">Rooms &amp; Suites</p>
          <h2 style={{ marginTop: "24px" }}>
            Elegance in
            <br />
            <em>every detail.</em>
          </h2>
        </div>
        <p className="lede reveal">
          Discover beautifully designed rooms and suites, created for comfort,
          relaxation and an exceptional stay.
        </p>
      </div>
      <div className="room-stage">
        <RoomCarousel
          rooms={ROOMS}
          activeIndex={activeIndex}
          onSelect={setActiveIndex}
        />
        <div className="room-meta" id="roomMeta" ref={metaRef}>
          <div className="idx">0{activeIndex + 1}</div>
          <div>
            <p className="note">
              Room category 0{activeIndex + 1} · presentation placeholder
            </p>
            <h3>
              {currentRoom.titlePrefix}
              <em>{currentRoom.titleEm}</em>
            </h3>
            <p>{currentRoom.copy}</p>
            <div className="room-facts">
              <div>
                <p className="k">Sleeps</p>
                <p className="v">To confirm</p>
              </div>
              <div>
                <p className="k">Size</p>
                <p className="v">To confirm</p>
              </div>
              <div>
                <p className="k">Rate</p>
                <p className="v">On enquiry</p>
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
        <div className="room-tabs" id="roomTabs" role="tablist" aria-label="Room categories">
          {ROOMS.map((room, i) => {
            const isOn = i === activeIndex;
            return (
              <button
                key={room.short}
                type="button"
                role="tab"
                className={isOn ? "on" : undefined}
                aria-selected={isOn}
                onClick={() => setActiveIndex(i)}
              >
                Placeholder 0{i + 1}
                <span>{room.short}</span>
              </button>
            );
          })}
        </div>
        <p className="note" style={{ marginTop: "26px" }}>
          Room names, sizes and rates will be published once confirmed by the
          hotel
        </p>
      </div>
    </section>
  );
}
