"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "./icons";

export function Marquee({ clients, roles, label, pause, play }) {
  const [paused, setPaused] = useState(false);
  const track = useRef(null);
  const stopped = useRef(false);
  const loop = [...clients, ...clients];

  useEffect(() => {
    stopped.current = paused;
  }, [paused]);

  useEffect(() => {
    const el = track.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    let last = 0;
    let pos = el.scrollLeft;
    let holding = false;
    let resume = 0;
    let width = 0;
    const items = el.querySelectorAll("li");
    const resize = new ResizeObserver(() => {
      width = items[clients.length].offsetLeft - items[0].offsetLeft;
    });
    const hold = () => {
      holding = true;
      clearTimeout(resume);
    };
    const release = (delay) => {
      clearTimeout(resume);
      resume = setTimeout(() => {
        holding = false;
        pos = el.scrollLeft;
      }, delay);
    };
    const onScroll = () => {
      if (!holding) return;
      if (el.scrollLeft > width) el.scrollLeft -= width;
      else if (el.scrollLeft < 1) el.scrollLeft += width;
    };
    const tick = (now) => {
      const dt = last ? Math.min(now - last, 64) : 0;
      last = now;
      if (!holding && !stopped.current) {
        pos += dt * 0.04;
        if (pos >= width) pos -= width;
        el.scrollLeft = pos;
      }
      frame = requestAnimationFrame(tick);
    };
    const enter = (e) => e.pointerType === "mouse" && hold();
    const leave = (e) => e.pointerType === "mouse" && release(0);
    const blur = () => release(0);
    const touchEnd = () => release(2500);
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerleave", leave);
    el.addEventListener("touchstart", hold, { passive: true });
    el.addEventListener("touchend", touchEnd);
    el.addEventListener("focusin", hold);
    el.addEventListener("focusout", blur);
    el.addEventListener("scroll", onScroll, { passive: true });
    resize.observe(el);
    const visible = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      last = 0;
      if (entry.isIntersecting) frame = requestAnimationFrame(tick);
    });
    visible.observe(el);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      visible.disconnect();
      clearTimeout(resume);
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerleave", leave);
      el.removeEventListener("touchstart", hold);
      el.removeEventListener("touchend", touchEnd);
      el.removeEventListener("focusin", hold);
      el.removeEventListener("focusout", blur);
      el.removeEventListener("scroll", onScroll);
    };
  }, [clients.length]);

  return (
    <div className="clients">
      <div className="clients-head">
        <p className="clients-l">{label}</p>
        <button type="button" className="icon" onClick={() => setPaused((v) => !v)} aria-label={paused ? play : pause} aria-pressed={paused}>
          {paused ? <Play /> : <Pause />}
        </button>
      </div>
      <div ref={track} className="mq bleed">
        <ul className="marquee">
          {loop.map((client, i) => {
            const copy = i >= clients.length;
            const role = client.role ? roles[client.role] : null;
            const body = (
              <>
                <Image src={client.logo} alt={client.name} fill sizes="200px" unoptimized={client.logo.endsWith(".svg")} />
                <span className="logo-tip" aria-hidden="true">
                  <span className="logo-tip-n">{client.name}</span>
                  {role?.split(" · ").map((r) => (
                    <span key={r} className="logo-tip-r">
                      {r}
                    </span>
                  ))}
                </span>
              </>
            );
            const name = role ? `${client.name} — ${role}` : client.name;
            return (
              <li key={`${client.name}-${i}`} aria-hidden={copy || undefined}>
                {client.href ? (
                  <a className="logo-cell glow" href={client.href} target="_blank" rel="noopener noreferrer" tabIndex={copy ? -1 : undefined} aria-label={name}>
                    {body}
                  </a>
                ) : (
                  <div className="logo-cell glow" tabIndex={copy ? -1 : 0} role="img" aria-label={name}>
                    {body}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
