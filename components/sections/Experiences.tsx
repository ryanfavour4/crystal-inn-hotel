import { serifFont } from "@/app/fonts";
import { EXPERIENCES } from "@/data/experiences";

export function Experiences() {
  return (
    <section className="relative section-wrap" id="experiences">
      <div className="max-w-[1440px] mx-auto mb-[clamp(50px,7vw,90px)] grid grid-cols-[1fr_2.1fr] max-[720px]:grid-cols-1 gap-[clamp(30px,6vw,110px)]">
        <div className="reveal">
          <p className="label-caps sec-label">Experiences</p>
        </div>
        <h2
          className={`${serifFont.className} reveal font-light text-[clamp(42px,6vw,84px)] leading-[1.02] tracking-[-.01em]`}
        >
          Days that unfold
          <br />
          <em>at your pace.</em>
        </h2>
      </div>
      <div className="max-w-[1440px] mx-auto flex flex-col gap-[clamp(70px,9vw,130px)]">
        {EXPERIENCES.map((exp) => (
          <article
            className={`${exp.flip ? "exp flip grid-cols-[4fr_7fr]" : "exp grid-cols-[7fr_4fr]"} grid max-[720px]:grid-cols-1 gap-[clamp(30px,6vw,100px)] max-[720px]:gap-[26px] items-center`}
            key={exp.num}
          >
            <div className="ph imgreveal overflow-hidden aspect-[16/10.5] max-[720px]:aspect-[4/3.4]">
              <img
                src={exp.img}
                alt={exp.alt}
                className="w-full h-[112%] object-cover"
                loading="lazy"
                data-parallax="0.06"
              />
            </div>
            <div className="reveal">
              <span className={`${serifFont.className} text-[18px] text-bronze tracking-[.2em]`}>
                {exp.num}
              </span>
              <h3
                className={`${serifFont.className} font-normal text-[clamp(34px,4vw,54px)] leading-[1.05] my-4`}
              >
                {exp.title}
              </h3>
              <p className="text-muted leading-[1.75] text-[15.5px] max-w-[400px]">
                {exp.description}
              </p>
              <p className="note-caps mt-[22px]">{exp.note}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
