import { ArrowRight } from "@/components/ui/ArrowIcons";

interface DiningProps {
  onBookClick: () => void;
}

export function Dining({ onBookClick }: DiningProps) {
  return (
    <section className="dining" id="dining">
      <div className="head reveal">
        <p className="label sec-label">Dining</p>
        <h2>
          An experience
          <br />
          <em>beyond the stay.</em>
        </h2>
        <p className="lede">
          Discover exceptional dining in an atmosphere designed to make every
          moment memorable.
        </p>
      </div>
      <div className="dining-img">
        <img
          src="/images/dining-main.jpg"
          alt="A marble dining room set for the evening, chandeliers above linen tables"
          loading="lazy"
          data-parallax="0.08"
        />
        <div className="dining-detail imgreveal">
          <img
            src="/images/dining-detail.jpg"
            alt="Morning coffee and pastries in soft window light"
            loading="lazy"
          />
        </div>
        <div className="dining-card reveal">
          <p className="label" style={{ color: "var(--bronze)" }}>
            The Restaurant
          </p>
          <h3>
            Evenings, composed
            <br />
            <em>with care.</em>
          </h3>
          <p>
            From the first coffee of the morning to the last course of the
            evening, dining at Crystal is unhurried, generous and quietly
            precise. Menus and opening hours will be shared here once confirmed.
          </p>
          <button className="textlink" type="button" onClick={onBookClick}>
            Discover dining <ArrowRight width={15} height={10} />
          </button>
        </div>
      </div>
    </section>
  );
}
