"use client";
import { useEffect, useState } from "react";

export default function ProjectRail({ sections }: { sections: string[] }) {
  const [active, setActive] = useState("s-0");
  const [pct, setPct] = useState(0);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const h = document.documentElement; const max = h.scrollHeight - h.clientHeight;
        setPct(max > 0 ? Math.min(100, (h.scrollTop / max) * 100) : 0);
      });
    };
    onScroll(); window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(es => { const v = es.find(e => e.isIntersecting); if (v) setActive(v.target.id); }, { rootMargin: "-20% 0px -70% 0px" });
    sections.forEach((_, i) => { const el = document.getElementById(`s-${i}`); if (el) io.observe(el); });
    return () => { window.removeEventListener("scroll", onScroll); io.disconnect(); cancelAnimationFrame(raf); };
  }, [sections]);

  return (
    <>
      <div className="progress" aria-hidden><span style={{ width: `${pct}%` }} /></div>
      <nav className="toc" aria-label="On this page">
        <p className="side-title">On this page</p>
        <ol>
          {sections.map((s, i) => (
            <li key={s}><a href={`#s-${i}`} aria-current={active === `s-${i}` ? "true" : undefined}>{s}</a></li>
          ))}
        </ol>
      </nav>
    </>
  );
}
