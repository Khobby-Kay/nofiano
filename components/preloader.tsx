"use client";

import { useEffect, useState } from "react";

export function Preloader() {
  const [hiding, setHiding] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hideAt = reduce ? 120 : 980;
    const goneAt = reduce ? 280 : 1320;
    const hide = window.setTimeout(() => setHiding(true), hideAt);
    const remove = window.setTimeout(() => setGone(true), goneAt);
    return () => {
      window.clearTimeout(hide);
      window.clearTimeout(remove);
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle("is-preloading", !gone);
    return () => document.body.classList.remove("is-preloading");
  }, [gone]);

  if (gone) return null;

  return (
    <div className={hiding ? "preloader is-hiding" : "preloader"} aria-hidden>
      <div className="preloader-glow" />
      <div className="preloader-stage">
        <svg className="preloader-mark" viewBox="0 0 124 60" aria-hidden>
          <circle className="c1" cx="34" cy="24" r="20.5" fill="#FF7D24" />
          <circle className="c2" cx="90" cy="36" r="20.5" fill="#FF7D24" />
          <path
            className="loop"
            d="M62 30C62 14.2 50.6 7 34 7C17.2 7 8 16.8 8 30C8 43.2 17.2 53 34 53C50.6 53 62 45.8 62 30C62 14.2 73.4 7 90 7C106.8 7 116 16.8 116 30C116 43.2 106.8 53 90 53C73.4 53 62 45.8 62 30Z"
            fill="none"
            stroke="#ffffff"
            strokeWidth="8"
            strokeLinejoin="round"
          />
        </svg>
        <p className="preloader-name">NOFIANO</p>
        <p className="preloader-tag">Global Sourcing</p>
      </div>
    </div>
  );
}
