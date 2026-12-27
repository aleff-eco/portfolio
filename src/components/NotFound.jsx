import { content } from "@/content/site";
import { ArrowRight, LogoMark } from "./icons";

export function NotFound() {
  const { es, en } = content;
  return (
    <main className="wrap sec lost">
      <LogoMark className="hdr-logo" />
      <div className="sec-head">
        <p className="caps muted">404</p>
        <h1 className="big h-sec">{es.notFound.title}</h1>
        <p className="sec-sub" lang="en">
          {en.notFound.title}
        </p>
      </div>
      <div className="ctas">
        <a href={es.path} className="btn btn-main">
          {es.notFound.home}
          <span className="o" aria-hidden="true">
            <ArrowRight />
          </span>
        </a>
        <a href={en.path} className="btn" lang="en" hrefLang="en">
          {en.notFound.home}
          <span className="o" aria-hidden="true">
            <ArrowRight />
          </span>
        </a>
      </div>
    </main>
  );
}
