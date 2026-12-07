"use client";

import Image from "next/image";
import { useState } from "react";
import { certs, certsWip } from "@/content/site";

const HEX = "M40 4 72 22v40L40 80 8 62V22Z";

export function Career({ c }) {
  const [open, setOpen] = useState(0);
  return (
    <section id="trayectoria" className="sec band">
      <div className="wrap">
        <div className="sec-head">
          <h2 className="big h-sec">{c.title}</h2>
          <p className="sec-sub">{c.hint}</p>
        </div>
        <ol className="tl-list">
          {c.items.map((item, i) => {
            const on = open === i;
            return (
              <li key={item.org} className={on ? "tl-item on" : "tl-item"}>
                <button type="button" className="tl" aria-expanded={on} aria-controls={`tl-${i}`} onClick={() => setOpen(i)}>
                  <span className="ring" aria-hidden="true" />
                  <span className="tl-main">
                    <span className="tl-org">{item.org}</span>
                    <span className="muted">{item.role}</span>
                  </span>
                  <span className="tl-yr">{item.when}</span>
                  <span className={item.now ? "seal fill-blue" : "seal"}>
                    <span className="seal-n">{item.sn}</span>
                    <span className="seal-w">{item.sw}</span>
                  </span>
                </button>
                <div id={`tl-${i}`} className="tl-panel" role="region" aria-label={item.org} inert={!on}>
                  <div className="tl-panel-in">
                    <div className="tl-body">
                      <p className="tl-sum">{item.summary}</p>
                      <ul className="tl-res">
                        {item.results.map((r) => (
                          <li key={r}>{r}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
        <div className="certs">
          <h3 className="certs-t">{c.certsTitle}</h3>
          <ul className="cert-list">
            {certs.map((cert) => (
              <li key={cert.name} className="cert">
                <Image src={cert.img} alt="" width={160} height={160} />
                <span className="cert-n">{cert.name}</span>
                <span className="cert-p">
                  {cert.provider}, {cert.year}
                </span>
              </li>
            ))}
            {certsWip.map((cert) => (
              <li key={cert.code} className="cert">
                <svg className="cert-wip" viewBox="0 0 80 84" aria-hidden="true">
                  <clipPath id={`hex-${cert.code}`}>
                    <path d={HEX} />
                  </clipPath>
                  <path className="cert-wip-hex" d={HEX} />
                  <text x="40" y="27" className="cert-wip-p">AWS</text>
                  <text x="40" y="42" className="cert-wip-c">{cert.code}</text>
                  <rect className="cert-wip-band" x="0" y="53" width="80" height="13" clipPath={`url(#hex-${cert.code})`} />
                  <text x="40" y="59.5" className="cert-wip-l">{cert.level}</text>
                </svg>
                <span className="cert-n">
                  AWS {cert.name} – {cert.level}
                </span>
                <span className="cert-s">{c.certWip}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
