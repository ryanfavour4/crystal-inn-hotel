import { serifFont } from "@/app/fonts";
import { ArrowRight } from "@/components/ui/ArrowIcons";

interface HeroProps {
  onBookClick: () => void;
}

export function Hero({ onBookClick }: HeroProps) {
  return (
    <section
      className="hero relative h-[100svh] min-h-[620px] max-[720px]:min-h-[560px] overflow-hidden bg-hero-bg text-white"
      aria-label="Welcome to Crystal"
    >
      <div className="ph">
        <img
          src="/images/hero.jpg"
          alt="The hotel entrance at dusk, palms and warm stone reflected in still water"
          className="w-full h-full object-cover object-[center_62%]"
          fetchPriority="high"
        />
      </div>
      <span className="scrollcue absolute z-[2] right-[clamp(20px,5vw,72px)] top-1/2 text-[10px] font-bold tracking-[.4em] uppercase text-white/75 flex items-center gap-[14px] max-[720px]:hidden">
        Scroll
      </span>
      <div className="absolute z-[2] inset-x-0 bottom-0 container-pad pb-[clamp(96px,13vh,140px)] max-[720px]:pb-[104px]">
        <p className="hero-label label-caps fade flex items-center gap-4 text-white/90">
          Welcome to Crystal
        </p>
        <h1
          className={`${serifFont.className} font-light text-[clamp(58px,10.5vw,152px)] leading-[.92] tracking-[-.01em] mt-[22px]`}
        >
          <span className="line">
            <span>A refined stay,</span>
          </span>
          <span className="line">
            <span>
              <em>redefined.</em>
            </span>
          </span>
        </h1>
        <div className="flex items-end justify-between gap-10 mt-[34px] max-[720px]:flex-col max-[720px]:items-start max-[720px]:gap-[26px]">
          <p className="fade d1 text-[clamp(15px,1.5vw,18px)] leading-[1.65] text-white/88 max-w-[420px] font-medium">
            Experience world-class comfort, exceptional dining, and timeless
            hospitality.
          </p>
          <button
            className="btn light btn-glass fade d2 flex-none py-[19px] px-[34px]"
            type="button"
            onClick={onBookClick}
          >
            Book your stay <ArrowRight />
          </button>
        </div>
      </div>
    </section>
  );
}
