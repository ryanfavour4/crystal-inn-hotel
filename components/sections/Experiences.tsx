import { EXPERIENCES } from "@/data/experiences";

export function Experiences() {
  return (
    <section className="wrap" id="experiences">
      <div className="exp-head">
        <div className="reveal">
          <p className="label sec-label">Experiences</p>
        </div>
        <h2 className="reveal">
          Days that unfold
          <br />
          <em>at your pace.</em>
        </h2>
      </div>
      <div className="exp-list">
        {EXPERIENCES.map((exp) => (
          <article className={exp.flip ? "exp flip" : "exp"} key={exp.num}>
            <div className="ph imgreveal">
              <img
                src={exp.img}
                alt={exp.alt}
                loading="lazy"
                data-parallax="0.06"
              />
            </div>
            <div className="reveal">
              <span className="num">{exp.num}</span>
              <h3>{exp.title}</h3>
              <p>{exp.description}</p>
              <p className="note" style={{ marginTop: "22px" }}>
                {exp.note}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
