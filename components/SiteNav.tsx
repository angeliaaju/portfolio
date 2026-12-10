"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

const links = [
  ["profile", "Profile"], ["research", "Research"], ["work", "Projects"],
  ["experience", "Experience"], ["education", "Education"], ["contact", "Contact"]
] as const;

export default function SiteNav({ home = false }: { home?: boolean }) {
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const base = home ? "" : "/";

  useEffect(() => {
    if (!home) return;
    const els = links.map(([id]) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      es => { const v = es.filter(e => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]; if (v) setActive(v.target.id); },
      { rootMargin: "-30% 0px -60% 0px", threshold: [0, 0.2, 0.6] }
    );
    els.forEach(e => io.observe(e));
    return () => io.disconnect();
  }, [home]);

  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", esc); return () => document.removeEventListener("keydown", esc);
  }, [open]);

  return (
    <header className="nav">
      <div className="nav-inner shell">
        <Link className="wordmark" href={home ? "#top" : "/"} aria-label="Angelia Aju Mathai, home">Angelia Aju Mathai</Link>
        <nav className="nav-links" aria-label="Primary">
          {links.slice(0, 5).map(([id, label]) => (
            <a key={id} href={`${base}#${id}`} aria-current={active === id ? "true" : undefined}>{label}</a>
          ))}
        </nav>
        <div className="nav-tools">
          <a className="nav-contact" href={`${base}#contact`} aria-current={active === "contact" ? "true" : undefined}>Contact</a>
          <ThemeToggle />
          <button type="button" className="icon-btn menu-btn" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(o => !o)}>
            {open ? <X size={20} aria-hidden /> : <Menu size={20} aria-hidden />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-menu" className="mobile-menu" aria-label="Mobile">
          {links.map(([id, label]) => <a key={id} href={`${base}#${id}`} onClick={() => setOpen(false)}>{label}</a>)}
        </nav>
      )}
    </header>
  );
}
