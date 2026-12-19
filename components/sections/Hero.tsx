import { ArrowRight } from "@/components/ui/ArrowIcons";

interface HeroProps {
  onBookClick: () => void;
}

export function Hero({ onBookClick }: HeroProps) {
  return (
    <section className="hero" aria-label="Welcome to Crystal">
      <div className="ph">
        <img
          src="/images/hero.jpg"
          alt="The hotel entrance at dusk, palms and warm stone reflected in still water"
          fetchPriority="high"
        />
      </div>
      <span className="scrollcue">Scroll</span>
      <div className="hero-inner">
        <p className="label fade">Welcome to Crystal</p>
        <h1>
          <span className="line">
            <span>A refined stay,</span>
          </span>
          <span className="line">
            <span>
              <em>redefined.</em>
            </span>
          </span>
        </h1>
        <div className="hero-row">
          <p className="fade d1">
            Experience world-class comfort, exceptional dining, and timeless
            hospitality.
          </p>
          <button className="btn light fade d2" type="button" onClick={onBookClick}>
            Book your stay <ArrowRight />
          </button>
        </div>
      </div>
    </section>
  );
}
