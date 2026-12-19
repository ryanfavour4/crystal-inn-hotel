import { Fragment } from "react";
import { serifFont } from "@/app/fonts";
import { ArrowRight } from "@/components/ui/ArrowIcons";

const INTRO_HEADING =
  "A luxury hotel where contemporary design, thoughtful service, and serene surroundings come together effortlessly.";

export function Introduction() {
  const words = INTRO_HEADING.trim().split(/\s+/);

  return (
    <section className="relative section-wrap" id="about">
      <div className="grid grid-cols-[1fr_2.1fr] max-[720px]:grid-cols-1 gap-[clamp(30px,6vw,110px)] max-w-[1440px] mx-auto">
        <div className="reveal">
          <p className="label-caps sec-label">The Crystal Experience</p>
        </div>
        <div>
          <h2
            id="wordReveal"
            className={`${serifFont.className} font-light tracking-[-.01em] text-[clamp(36px,4.6vw,66px)] leading-[1.14] max-w-[900px] word-reveal`}
          >
            {words.map((word, idx) => (
              <Fragment key={`${word}-${idx}`}>
                <span className="w">{word}</span>
                {idx < words.length - 1 ? " " : ""}
              </Fragment>
            ))}
          </h2>
          <div className="reveal mt-9 flex gap-10 items-center flex-wrap">
            <a className="textlink" href="#rooms">
              Discover more <ArrowRight width={15} height={10} />
            </a>
            <p className="note-caps">Est. — to be confirmed</p>
          </div>
        </div>
      </div>
      <div className="max-w-[1440px] mt-[clamp(60px,8vw,110px)] mx-auto grid grid-cols-[7fr_4fr] max-[720px]:grid-cols-1 gap-[clamp(18px,3vw,44px)] items-start">
        <figure>
          <div className="aspect-[16/10] overflow-hidden imgreveal">
            <img
              src="/images/intro-lobby.jpg"
              alt="A calm stone lobby with tall windows and low lounge seating"
              className="w-full h-[112%] object-cover"
              loading="lazy"
              data-parallax="0.06"
            />
          </div>
          <figcaption className="flex justify-between gap-5 pt-[14px] text-[11px] tracking-[.2em] uppercase text-faint font-semibold">
            <span>The Lobby</span>
            <span>01</span>
          </figcaption>
        </figure>
        <figure>
          <div className="aspect-[3/4.1] overflow-hidden mt-[clamp(40px,7vw,120px)] max-[720px]:mt-0 max-[720px]:w-[78%] max-[720px]:ml-auto max-[720px]:aspect-[3/3.6] imgreveal">
            <img
              src="/images/intro-light-stone.jpg"
              alt="Sunlight across travertine walls and a quiet lounge"
              className="w-full h-[112%] object-cover"
              loading="lazy"
              data-parallax="0.1"
            />
          </div>
          <figcaption className="flex justify-between gap-5 pt-[14px] text-[11px] tracking-[.2em] uppercase text-faint font-semibold">
            <span>Light &amp; Stone</span>
            <span>02</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
