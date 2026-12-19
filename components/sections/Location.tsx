"use client";

import { useState } from "react";
import { ArrowRight } from "@/components/ui/ArrowIcons";

export function Location() {
  const [showNote, setShowNote] = useState(false);

  return (
    <section className="loc" id="location">
      <div className="ph">
        <img
          src="/images/location.jpg"
          alt="The city waterfront at golden hour"
          loading="lazy"
          data-parallax="0.07"
        />
      </div>
      <div className="tx">
        <p className="label sec-label reveal">Location</p>
        <h2 className="reveal">
          In the city,
          <br />
          <em>apart from it.</em>
        </h2>
        <p className="lede reveal">
          Crystal sits within easy reach of the city&apos;s business, dining and
          cultural life — and far enough from its noise to feel like a retreat.
        </p>
        <div className="loc-rows reveal">
          <div>
            <span className="k">Address</span>
            <span className="v">To be confirmed</span>
          </div>
          <div>
            <span className="k">Nearby</span>
            <span className="v">Landmarks to be verified</span>
          </div>
          <div>
            <span className="k">Arrivals</span>
            <span className="v">Transfer details to follow</span>
          </div>
        </div>
        <div className="reveal">
          <button
            className="btn dark"
            id="locBtn"
            type="button"
            onClick={() => setShowNote(true)}
          >
            View location <ArrowRight />
          </button>
          <p
            className="note"
            id="locNote"
            style={{ marginTop: "18px", minHeight: "16px" }}
          >
            {showNote
              ? "Directions will open here once the hotel confirms its address."
              : ""}
          </p>
        </div>
      </div>
    </section>
  );
}
