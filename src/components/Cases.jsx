import { ArrowRight } from "./icons";

export function Cases({ c }) {
  return (
    <section id="casos" className="sec band">
      <div className="wrap">
        <div className="sec-head">
          <h2 className="big h-sec">{c.title}</h2>
          <p className="sec-sub">{c.sub}</p>
        </div>
        <div className="cases">
          {c.items.map((item) => (
            <article key={item.org} className="case">
              <div className="case-head">
                <p className="case-org">{item.org}</p>
                <h3 className="case-t">{item.title}</h3>
                <ul className="case-figs">
                  {item.figures.map((f) => (
                    <li key={f.l}>
                      <span className="big case-n">{f.n}</span>
                      <span className="case-l">{f.l}</span>
                    </li>
                  ))}
                </ul>
                {item.href && (
                  <a className="btn" href={item.href} target="_blank" rel="noopener noreferrer">
                    {item.cta}
                    <span className="o" aria-hidden="true">
                      <ArrowRight />
                    </span>
                  </a>
                )}
              </div>
              <dl className="case-body">
                {["problem", "work", "result"].map((k) => (
                  <div key={k}>
                    <dt>{c.labels[k]}</dt>
                    <dd>{item[k]}</dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
