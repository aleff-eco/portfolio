import Image from "next/image";
import { clients } from "@/content/site";
import { ArrowDown, ArrowRight, Scribble } from "./icons";
import { Marquee } from "./Marquee";
import { Typed } from "./Typed";

const ORBIT = [
  ["AWS", "tag-a"],
  ["CI/CD", "tag-b"],
  ["Docker", "tag-c"],
];

export function Hero({ t }) {
  const h = t.hero;
  return (
    <section id="inicio" className="hero-sec">
      <div className="swiss" aria-hidden="true" />
      <div className="wrap hero-in">
        <div className="hero">
          <div className="hero-copy">
            <p className="eyebrow">{h.eyebrow}</p>
            <h1 className="h1">
              <span className="big hello">
                {h.hello1}
                <br />
                <span className="under">
                  {h.hello2}
                  <Scribble />
                </span>
              </span>
            </h1>
            <Typed words={h.words} />
            <p className="hero-sub">{h.sub}</p>
            <div className="ctas">
              <a href="#contacto" className="btn btn-main">
                {h.cta}
                <span className="o" aria-hidden="true">
                  <ArrowRight />
                </span>
              </a>
              <a href="#proyectos" className="btn">
                {h.cta2}
                <span className="o" aria-hidden="true">
                  <ArrowDown />
                </span>
              </a>
            </div>
          </div>
          <div className="orbs" aria-hidden="true">
            <div className="orb orb-disc fill-blue cut" />
            <div className="orb orb-ring orbit">
              <span />
            </div>
            <div className="orb orb-core">
              <Image src="/logo.webp" alt="" width={400} height={400} unoptimized priority />
            </div>
            <div className="orb orb-ink float fill-ink cut" />
            <div className="orb orb-cyan fill-cyan" />
            {ORBIT.map(([label, pos]) => (
              <span key={label} className={`orb-tag ${pos}`}>
                {label}
              </span>
            ))}
          </div>
        </div>
        <div className="stats">
          <div>
            <p className="big stat-n">5+</p>
            <p className="stat-l">{h.stats.years}</p>
          </div>
          <div>
            <p className="big stat-n">30+</p>
            <p className="stat-l">{h.stats.systems}</p>
          </div>
          <div>
            <p className="big stat-n">100%</p>
            <p className="stat-l">{h.stats.deadlines}</p>
          </div>
          <div>
            <p className="big stat-n">6</p>
            <p className="stat-l">{h.stats.certs}</p>
          </div>
        </div>
        <Marquee clients={clients} roles={t.clients.roles} label={t.clients.label} pause={t.clients.pause} play={t.clients.play} />
      </div>
    </section>
  );
}
