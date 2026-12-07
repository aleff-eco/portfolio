import { TechStack } from "./TechStack";

export function Services({ s }) {
  return (
    <section id="servicios" className="sec">
      <div className="wrap">
        <div className="sec-head">
          <h2 className="big h-sec">{s.title}</h2>
          <p className="sec-sub">{s.sub}</p>
        </div>
        <ul className="svc-list">
          {s.items.map((item) => (
            <li key={item.title} className="svc">
              <h3 className="svc-t">{item.title}</h3>
              <div className="svc-b">
                <p className="svc-x">{item.text}</p>
                <p className="tools">{item.tools}</p>
              </div>
            </li>
          ))}
        </ul>
        <TechStack openLabel={s.techOpen} closeLabel={s.techClose} cols={s.techCols} />
      </div>
    </section>
  );
}
