import { ArrowRight } from "@/components/ui/ArrowIcons";

interface FinalCTAProps {
  onBookClick: () => void;
}

export function FinalCTA({ onBookClick }: FinalCTAProps) {
  return (
    <section className="final">
      <img
        src="/images/final-cta.jpg"
        alt="The hotel and pool glowing at dusk"
        loading="lazy"
        data-parallax="0.08"
      />
      <div className="in">
        <p className="label reveal">Reservations</p>
        <h2 className="reveal">
          Your stay
          <br />
          <em>begins here.</em>
        </h2>
        <p className="reveal">Discover the Crystal experience.</p>
        <button className="btn reveal" type="button" onClick={onBookClick}>
          Reserve your stay <ArrowRight />
        </button>
      </div>
    </section>
  );
}
