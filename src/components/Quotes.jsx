import Image from "next/image";

export function Quotes({ q }) {
  return (
    <section className="sec" aria-label={q.label}>
      <div className="wrap">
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
