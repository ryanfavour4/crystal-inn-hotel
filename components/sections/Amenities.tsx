import { AMENITIES } from "@/data/amenities";
import type { AmenityIconKey } from "@/types/crystal";

function AmenityIcon({ icon }: { icon: AmenityIconKey }) {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      {icon === "bell" && (
        <path d="M4 20h24M16 6a9 9 0 0 1 9 9v5H7v-5a9 9 0 0 1 9-9ZM16 6V4M13 24h6" />
      )}
      {icon === "wave" && (
        <path d="M2 13c4-4 8-4 12 0s8 4 12 0M2 21c4-4 8-4 12 0s8 4 12 0M16 3v4" />
      )}
      {icon === "cloche" && (
        <path d="M3 24h26M5 24a11 11 0 0 1 22 0M16 13V9M13.5 7h5" />
      )}
      {icon === "wifi" && (
        <path d="M4 12a17 17 0 0 1 24 0M8.5 17a11 11 0 0 1 15 0M13 21.5a5.5 5.5 0 0 1 6 0M16 26h.01" />
      )}
      {icon === "key" && (
        <>
          <circle cx="10" cy="19" r="6.5" />
          <path d="M14.5 14.5 27 2M21 8l4 4M24.5 4.5l3 3" />
        </>
      )}
    </svg>
  );
}

export function Amenities() {
  return (
    <section className="amenities" aria-label="Hotel highlights">
      <div className="in">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "baseline",
            gap: "24px",
            flexWrap: "wrap",
          }}
          className="reveal"
        >
          <p className="label sec-label">Hotel Highlights</p>
          <p className="note">Facilities shown subject to confirmation</p>
        </div>
        <div className="amen-grid" id="amenGrid">
          {AMENITIES.map((item) => (
            <div className="amen reveal" key={item.title}>
              <AmenityIcon icon={item.icon} />
              <h4>{item.title}</h4>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
