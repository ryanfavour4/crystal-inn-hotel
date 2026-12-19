"use client";

import { plural } from "@/utils/booking";

interface GuestSelectorProps {
  adults: number;
  childrenCount: number;
  rooms: number;
  onUpdate: (key: "adults" | "children" | "rooms", delta: number) => void;
  onDone: () => void;
}

export function GuestSelector({
  adults,
  childrenCount,
  rooms,
  onUpdate,
  onDone,
}: GuestSelectorProps) {
  const renderRow = (
    key: "adults" | "children" | "rooms",
    title: string,
    sub: string,
    value: number,
    min: number,
    max: number
  ) => (
    <div className="step-row" key={key}>
      <div>
        <b>{title}</b>
        <span>{sub}</span>
      </div>
      <div className="stepper">
        <button
          type="button"
          aria-label={`Fewer ${title.toLowerCase()}`}
          disabled={value <= min}
          onClick={() => onUpdate(key, -1)}
        >
          −
        </button>
        <output>{value}</output>
        <button
          type="button"
          aria-label={`More ${title.toLowerCase()}`}
          disabled={value >= max}
          onClick={() => onUpdate(key, 1)}
        >
          +
        </button>
      </div>
    </div>
  );

  return (
    <>
      <div className="pop-head">
        <div>
          <p className="t">
            Guests &amp; <em>rooms</em>
          </p>
          <p className="hint">Tell us who is coming</p>
        </div>
      </div>
      <div className="step-rows">
        {renderRow("adults", "Adults", "Ages 13 and above", adults, 1, 8)}
        {renderRow("rooms", "Rooms", "Accommodation", rooms, 1, 5)}
        {renderRow("children", "Children", "Ages 0 – 12", childrenCount, 0, 6)}
      </div>
      <div className="pop-done">
        <p className="sum">
          <b>{plural(adults + childrenCount, "guest")}</b> in{" "}
          <b>{plural(rooms, "room")}</b>
        </p>
        <button
          type="button"
          className="btn dark"
          id="gDone"
          style={{ padding: "14px 28px" }}
          onClick={onDone}
        >
          Done
        </button>
      </div>
    </>
  );
}
