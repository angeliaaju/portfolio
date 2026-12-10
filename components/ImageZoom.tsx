"use client";
import Image from "next/image";
import { useRef } from "react";
import { Maximize2, X } from "lucide-react";

export default function ImageZoom({ src, alt, width, height, caption }: { src: string; alt: string; width: number; height: number; caption: string }) {
  const dlg = useRef<HTMLDialogElement>(null);
  return (
    <figure className="figure">
      <button type="button" className="figure-btn" onClick={() => dlg.current?.showModal()} aria-label={`Enlarge: ${alt}`}>
        <Image src={src} alt={alt} width={width} height={height} sizes="(max-width: 900px) 100vw, 900px" priority />
        <span className="zoom-hint"><Maximize2 size={14} aria-hidden /> Click to enlarge</span>
      </button>
      <figcaption>{caption}</figcaption>
      <dialog ref={dlg} className="lightbox" aria-label={alt} onClick={e => { if (e.target === dlg.current) dlg.current?.close(); }}>
        <button type="button" className="icon-btn lightbox-close" onClick={() => dlg.current?.close()}><X size={18} aria-hidden /> Close</button>
        <Image src={src} alt={alt} width={width} height={height} sizes="100vw" />
      </dialog>
    </figure>
  );
}
