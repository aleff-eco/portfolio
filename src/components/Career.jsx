import Image from "next/image";
import { certs, certsWip } from "@/content/site";
import { Timeline } from "./Timeline";

const HEX = "M40 4 72 22v40L40 80 8 62V22Z";

export function Career({ c }) {
  return (
    <section id="trayectoria" className="sec band">
      <div className="wrap">
        <div className="sec-head">
          <h2 className="big h-sec">{c.title}</h2>
          <p className="sec-sub">{c.hint}</p>
        </div>
        <Timeline items={c.items} />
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
