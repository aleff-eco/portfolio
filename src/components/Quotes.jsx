import Image from "next/image";

export function Quotes({ q }) {
  return (
    <section className="sec">
      <div className="wrap">
        <div className="sec-head">
          <h2 className="big h-sec">{q.title}</h2>
          <p className="sec-sub">{q.sub}</p>
        </div>
        <div className="quotes">
          {q.items.map((item) => (
            <figure key={item.who} className="quote">
              <span className="quote-mark" aria-hidden="true">“</span>
              <blockquote>{item.text}</blockquote>
              <figcaption className="quote-who">
                <Image src={item.logo} alt="" width={44} height={44} unoptimized={item.logo.endsWith(".svg")} />
                <span className="quote-id">
                  <span className="quote-role">{item.role}</span>
                  <span className="muted">{item.who}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
