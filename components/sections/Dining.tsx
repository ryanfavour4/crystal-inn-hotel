import { serifFont } from "@/app/fonts";
import { ArrowRight } from "@/components/ui/ArrowIcons";

interface DiningProps {
  onBookClick: () => void;
}

export function Dining({ onBookClick }: DiningProps) {
  return (
    <section className="dining relative pt-[clamp(90px,12vw,170px)]" id="dining">
      <div className="reveal container-pad max-w-[1440px] mx-auto text-center">
        <p className="label-caps sec-label justify-center">Dining</p>
        <h2
          className={`${serifFont.className} font-light text-[clamp(42px,6vw,84px)] leading-[1.02] tracking-[-.01em] mt-[26px] mx-auto mb-5 max-w-[900px]`}
        >
          An experience
          <br />
          <em>beyond the stay.</em>
        </h2>
        <p className="text-[16.5px] leading-[1.75] text-muted max-w-[480px] mx-auto">
          Discover exceptional dining in an atmosphere designed to make every
          moment memorable.
        </p>
      </div>
      <div className="dining-img mt-[clamp(50px,7vw,90px)] relative h-[88svh] min-h-[520px] overflow-hidden max-[720px]:h-auto max-[720px]:min-h-0 max-[720px]:flex max-[720px]:flex-col">
        <img
          src="/images/dining-main.jpg"
          alt="A marble dining room set for the evening, chandeliers above linen tables"
          loading="lazy"
          data-parallax="0.08"
        />
        <div className="imgreveal dining-detail-shadow absolute z-[2] right-[clamp(20px,5vw,72px)] top-[clamp(24px,6vw,72px)] w-[min(300px,34vw)] aspect-[4/5] overflow-hidden max-[720px]:hidden">
          <img
            src="/images/dining-detail.jpg"
            alt="Morning coffee and pastries in soft window light"
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>
        <div className="dining-card reveal absolute z-[2] left-[clamp(20px,5vw,72px)] bottom-[clamp(24px,6vw,72px)] bg-ivory max-w-[440px] py-[38px] px-10 max-[720px]:relative max-[720px]:left-0 max-[720px]:bottom-0 max-[720px]:max-w-none">
          <p className="text-[14.5px] leading-[1.7] mb-[18px] font-bold tracking-[.32em] uppercase text-bronze">
            The Restaurant
          </p>
          <h3
            className={`${serifFont.className} font-normal text-[34px] leading-[1.12] my-3`}
          >
            Evenings, composed
            <br />
            <em>with care.</em>
          </h3>
          <p className="text-muted text-[14.5px] leading-[1.7] mb-[18px]">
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
