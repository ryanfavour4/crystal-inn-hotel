import { serifFont } from "@/app/fonts";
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
      className="inline align-baseline text-bronze mb-5"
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
    <section
      className="relative bg-white border-y border-line-soft"
      aria-label="Hotel highlights"
    >
      <div className="max-w-[1440px] mx-auto pt-16 container-pad pb-14">
        <div className="reveal flex justify-between items-baseline gap-6 flex-wrap">
          <p className="label-caps sec-label">Hotel Highlights</p>
          <p className="note-caps">Facilities shown subject to confirmation</p>
        </div>
        <div
          className="grid grid-cols-5 max-[1020px]:grid-cols-2 max-[1020px]:gap-x-5 max-[1020px]:gap-y-[38px] mt-11"
          id="amenGrid"
        >
          {AMENITIES.map((item) => (
            <div
              className="amen reveal py-2 pr-[30px] mr-[30px] border-r border-line-soft"
              key={item.title}
            >
              <AmenityIcon icon={item.icon} />
              <h4
                className={`${serifFont.className} text-[23px] font-medium leading-[1.15] mb-2`}
              >
                {item.title}
              </h4>
              <p className="text-[12.5px] text-muted leading-[1.6]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
