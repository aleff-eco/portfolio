import Image from "next/image";
import { clients } from "@/content/site";
import { waves } from "@/lib/waves";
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
      <div className="wrap hero-in">
        <div className="hero">
          <div className="hero-copy">
            <p className="eyebrow">{h.eyebrow}</p>
            <h1 className="h1">
              <span className="big hello">
                {h.title1}
                <br />
                <span className="under">
                  {h.title2}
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
            <svg className="waves" viewBox="-900 -900 1800 1800">
              {waves.map((w, i) => (
                <path key={w.apex} d={w.d} strokeDasharray={w.dashed ? "2 14" : undefined} style={{ "--o": w.opacity, "--d": i }} />
              ))}
            </svg>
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
          {h.stats.map((s) => (
            <div key={s.l}>
              <p className="big stat-n">{s.n}</p>
              <p className="stat-l">{s.l}</p>
            </div>
          ))}
        </div>
        <Marquee clients={clients} roles={t.clients.roles} label={t.clients.label} pause={t.clients.pause} play={t.clients.play} />
      </div>
    </section>
  );
}
