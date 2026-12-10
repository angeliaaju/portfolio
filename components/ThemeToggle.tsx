"use client";
import { useEffect, useRef, useState } from "react";
import { Palette, Check } from "lucide-react";

const themes = [
  { id: "light", name: "Paper", note: "Warm light" },
  { id: "dark", name: "Night", note: "Dark" },
  { id: "slate", name: "Slate", note: "Academic blue" },
  { id: "sepia", name: "Sepia", note: "Ink on parchment" },
  { id: "contrast", name: "High contrast", note: "Black and yellow" }
];

export default function ThemeToggle() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState("light");
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => { setTheme(document.documentElement.dataset.theme || "light"); }, []);
  useEffect(() => {
    if (!open) return;
    const away = (e: MouseEvent) => { if (box.current && !box.current.contains(e.target as Node)) setOpen(false); };
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", away); document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("mousedown", away); document.removeEventListener("keydown", esc); };
  }, [open]);

  const choose = (id: string) => {
    document.documentElement.dataset.theme = id; setTheme(id); setOpen(false);
    try { localStorage.setItem("theme", id); } catch {}
  };

  return (
    <div className="theme" ref={box}>
      <button type="button" className="icon-btn" aria-expanded={open} aria-controls="theme-list" onClick={() => setOpen(o => !o)}>
        <Palette size={18} aria-hidden /> <span>Theme</span>
      </button>
      {open && (
        <ul id="theme-list" className="theme-list" aria-label="Colour theme">
          {themes.map(t => (
            <li key={t.id}>
              <button type="button" aria-pressed={theme === t.id} onClick={() => choose(t.id)}>
                <span className={`swatch swatch-${t.id}`} aria-hidden />
                <span><b>{t.name}</b><small>{t.note}</small></span>
                {theme === t.id && <Check size={16} aria-hidden />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
