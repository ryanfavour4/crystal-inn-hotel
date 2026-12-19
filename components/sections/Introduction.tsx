import { ArrowRight } from "@/components/ui/ArrowIcons";

const INTRO_HEADING =
  "A luxury hotel where contemporary design, thoughtful service, and serene surroundings come together effortlessly.";

export function Introduction() {
  const words = INTRO_HEADING.trim().split(/\s+/);

  return (
    <section className="wrap" id="about">
      <div className="intro-grid">
        <div className="reveal">
          <p className="label sec-label">The Crystal Experience</p>
        </div>
        <div>
          <h2 id="wordReveal">
            {words.map((word, idx) => (
              <span key={`${word}-${idx}`}>
                <span className="w">{word}</span>
                {idx < words.length - 1 ? " " : ""}
              </span>
            ))}
          </h2>
          <div
            className="reveal"
            style={{
              marginTop: "36px",
              display: "flex",
              gap: "40px",
              alignItems: "center",
              flexWrap: "wrap",
            }}
          >
            <a className="textlink" href="#rooms">
              Discover more <ArrowRight width={15} height={10} />
            </a>
            <p className="note">Est. — to be confirmed</p>
          </div>
        </div>
      </div>
      <div className="intro-imgs">
        <figure>
          <div className="a imgreveal">
            <img
              src="/images/intro-lobby.jpg"
              alt="A calm stone lobby with tall windows and low lounge seating"
              loading="lazy"
              data-parallax="0.06"
            />
          </div>
          <figcaption className="caption">
            <span>The Lobby</span>
            <span>01</span>
          </figcaption>
        </figure>
        <figure>
          <div className="b imgreveal">
            <img
              src="/images/intro-light-stone.jpg"
              alt="Sunlight across travertine walls and a quiet lounge"
              loading="lazy"
              data-parallax="0.1"
            />
          </div>
          <figcaption className="caption">
            <span>Light &amp; Stone</span>
            <span>02</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
