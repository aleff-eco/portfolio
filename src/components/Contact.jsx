"use client";

import { useEffect, useRef, useState } from "react";
import { LINKS } from "@/content/site";
import { Captcha } from "./Captcha";
import { ArrowRight, Close } from "./icons";

async function unlockMail(captcha) {
  const res = await fetch("/api/contacto", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ captcha }),
  });
  if (!res.ok) throw new Error();
  return (await res.json()).email;
}

export function Contact({ c, cv, lang }) {
  const [mail, setMail] = useState(null);
  const [asking, setAsking] = useState(false);
  const [sending, setSending] = useState(false);
  const [toast, setToast] = useState(null);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const notify = (ok) => {
    clearTimeout(timer.current);
    setToast(ok);
    timer.current = setTimeout(() => setToast(null), 4500);
  };

  const reveal = async (e) => {
    try {
      setMail(await unlockMail(e.detail.payload));
    } catch {
      setAsking(false);
      notify(false);
    }
  };

  const submit = async (e) => {
    e.preventDefault();
    if (sending) return;
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get("_honey")) {
      form.reset();
      notify(true);
      return;
    }
    setSending(true);
    try {
      const email = await unlockMail(data.get("altcha"));
      data.delete("altcha");
      data.set("_captcha", "false");
      data.set("_template", "box");
      const res = await fetch(`https://formsubmit.co/${email}`, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error();
      form.reset();
      form.querySelector("altcha-widget")?.reset();
      notify(true);
    } catch {
      notify(false);
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contacto" className="contact">
      <div className="contact-ring" aria-hidden="true" />
      <div className="contact-ball fill-cyan hide-sm" aria-hidden="true" />
      <div className="wrap sec" style={{ position: "relative" }}>
        <div className="two">
          <div className="contact-copy">
            <h2 className="big contact-t">{c.title}</h2>
            <p className="contact-sub">{c.sub}</p>
            <div className="contact-mail" aria-live="polite">
              {mail && <a href={`mailto:${mail}`}>{mail}</a>}
              {!mail && asking && <Captcha lang={lang} auto="onload" onverified={reveal} />}
              {!mail && !asking && (
                <button type="button" onClick={() => setAsking(true)}>
                  {c.showMail}
                </button>
              )}
            </div>
            <div className="contact-links">
              <a href={`/cv/${cv.file}`} download>
                {c.cv} ↓
              </a>
              {LINKS.whatsapp && (
                <a href={`https://wa.me/${LINKS.whatsapp}?text=${encodeURIComponent(c.whatsappText)}`} target="_blank" rel="noopener noreferrer">
                  WhatsApp ↗
                </a>
              )}
              {LINKS.agenda && (
                <a href={LINKS.agenda} target="_blank" rel="noopener noreferrer">
                  {c.agenda} ↗
                </a>
              )}
              <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn ↗
              </a>
              <a href={LINKS.github} target="_blank" rel="noopener noreferrer">
                GitHub ↗
              </a>
            </div>
          </div>
          <form className="form" onSubmit={submit}>
            <fieldset className="reasons">
              <legend>{c.reasonLabel}</legend>
              <div className="chips">
                {c.reasons.map((r, i) => (
                  <label key={r} className="chip">
                    <input type="radio" name="motivo" value={r} defaultChecked={i === 0} />
                    {r}
                  </label>
                ))}
              </div>
            </fieldset>
            <div className="field">
              <label htmlFor="c-name">
                {c.name}
              </label>
              <input id="c-name" name="name" type="text" autoComplete="name" required />
            </div>
            <div className="field">
              <label htmlFor="c-mail">
                {c.email}
              </label>
              <input id="c-mail" name="email" type="email" autoComplete="email" required />
            </div>
            <div className="field">
              <label htmlFor="c-msg">
                {c.message}
              </label>
              <textarea id="c-msg" name="message" rows={3} required />
            </div>
            <Captcha lang={lang} />
            <input type="text" name="_honey" className="sr-only" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <button type="submit" className="btn btn-main" style={{ alignSelf: "flex-start" }} disabled={sending}>
              {sending ? c.sending : c.send}
              <span className="o" aria-hidden="true">
                <ArrowRight />
              </span>
            </button>
          </form>
        </div>
      </div>
      {toast !== null && (
        <div className="toast" role="status" aria-live={toast ? "polite" : "assertive"}>
          <div style={{ flex: 1 }}>
            <p style={{ fontWeight: 700 }}>{toast ? c.okTitle : c.errTitle}</p>
            <p className="muted">
              {toast ? c.okText : c.errText}
            </p>
          </div>
          <button type="button" className="icon" onClick={() => setToast(null)} aria-label={c.close}>
            <Close />
          </button>
        </div>
      )}
    </section>
  );
}
