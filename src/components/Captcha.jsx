"use client";

import { useEffect, useRef, useState } from "react";

export function Captcha({ lang, ...props }) {
  const box = useRef(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let active = true;
    const near = new IntersectionObserver(
      async ([entry]) => {
        if (!entry.isIntersecting) return;
        near.disconnect();
        await import("altcha");
        await import("altcha/i18n/es-419");
        if (active) setReady(true);
      },
      { rootMargin: "600px" },
    );
    near.observe(box.current);
    return () => {
      active = false;
      near.disconnect();
    };
  }, []);

  return (
    <div ref={box} className="captcha">
      {ready && <altcha-widget challenge="/api/contacto" language={lang === "es" ? "es-419" : "en"} {...props} />}
    </div>
  );
}
