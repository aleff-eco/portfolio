"use client";

import Image from "next/image";
import { useState } from "react";
import { certs } from "@/content/site";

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
          </ul>
          <p className="cert-next">{c.certNext}</p>
        </div>
      </div>
    </section>
  );
}
