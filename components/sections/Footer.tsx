"use client";

import { useSyncExternalStore } from "react";

const noopSubscribe = () => () => {};
const getClientYear = () => String(new Date().getFullYear());
const getServerYear = () => "";

export function Footer() {
  const year = useSyncExternalStore(
    noopSubscribe,
    getClientYear,
    getServerYear
  );

  return (
    <footer>
      <div className="foot-grid">
        <div>
          <span className="wordmark">
            CRYSTAL<small>HOTELS</small>
          </span>
          <p className="state">
            Contemporary design, thoughtful service, and serene surroundings.
          </p>
        </div>
        <div>
          <h5>Explore</h5>
          <ul>
            <li>
              <a href="#rooms">Rooms &amp; Suites</a>
            </li>
            <li>
              <a href="#dining">Dining</a>
            </li>
            <li>
              <a href="#experiences">Experiences</a>
            </li>
            <li>
              <a href="#location">Location</a>
            </li>
          </ul>
        </div>
        <div>
          <h5>Hotel</h5>
          <ul>
            <li>
              <a href="#about">About Crystal</a>
            </li>
            <li>
              <span>
                Privacy Policy <span className="ph-note">· to follow</span>
              </span>
            </li>
            <li>
              <span>
                Terms &amp; Conditions{" "}
                <span className="ph-note">· to follow</span>
              </span>
            </li>
          </ul>
        </div>
        <div>
          <h5>Contact</h5>
          <ul>
            <li>
              <span>
                Address <span className="ph-note">· to be confirmed</span>
              </span>
            </li>
            <li>
              <span>
                Reservations <span className="ph-note">· to be confirmed</span>
              </span>
            </li>
            <li>
              <span>
                Email <span className="ph-note">· to be confirmed</span>
              </span>
            </li>
            <li>
              <span>
                Instagram <span className="ph-note">· to be confirmed</span>
              </span>
            </li>
          </ul>
        </div>
      </div>
      <div className="giant" aria-hidden="true">
        CRYSTAL
      </div>
      <div className="foot-bar">
        <span>
          © <span id="year">{year}</span> Crystal Hotels. All rights reserved.
        </span>
        <span>
          Photography shown for design presentation, to be replaced with the
          property&apos;s own.
        </span>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}
