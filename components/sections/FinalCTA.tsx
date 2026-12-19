import { serifFont } from "@/app/fonts";
import { ArrowRight } from "@/components/ui/ArrowIcons";

interface FinalCTAProps {
  onBookClick: () => void;
}

export function FinalCTA({ onBookClick }: FinalCTAProps) {
  return (
    <section className="final relative h-[96svh] min-h-[600px] overflow-hidden text-white grid place-items-center text-center">
      <img
        src="/images/final-cta.jpg"
        alt="The hotel and pool glowing at dusk"
        loading="lazy"
        data-parallax="0.08"
      />
      <div className="relative z-[2] px-[22px]">
        <p className="label-caps reveal text-white/85">Reservations</p>
        <h2
          className={`${serifFont.className} reveal font-light text-[clamp(54px,9vw,128px)] leading-[1.02] tracking-[-.01em] mt-6 mb-[18px]`}
        >
          Your stay
          <br />
          <em>begins here.</em>
        </h2>
        <p
          className={`${serifFont.className} reveal italic text-[clamp(20px,2.4vw,28px)] text-white/90 mb-[42px]`}
        >
          Discover the Crystal experience.
        </p>
        <button
          className="btn reveal py-5 px-[42px] bg-white text-ink border-white hover:bg-ink hover:text-ivory hover:border-ink"
          type="button"
          onClick={onBookClick}
        >
          Reserve your stay <ArrowRight />
        </button>
      </div>
    </section>
  );
}
