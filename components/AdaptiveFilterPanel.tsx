"use client";

import { useId, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { Filter, RotateCcw } from "lucide-react";

const MOBILE_QUERY = "(max-width: 767px)";
const subscribe = (callback: () => void) => {
  const media = window.matchMedia(MOBILE_QUERY);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
};
const getSnapshot = () => window.matchMedia(MOBILE_QUERY).matches;
const getServerSnapshot = () => false;

interface AdaptiveFilterPanelProps {
  title: string;
  children: ReactNode;
  onApply: () => void;
  onReset: () => void;
  activeCount?: number;
}

export default function AdaptiveFilterPanel({ title, children, onApply, onReset, activeCount = 0 }: AdaptiveFilterPanelProps) {
  const id = useId();
  const isMobile = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [dragHeight, setDragHeight] = useState<number | null>(null);
  const [settledHeight, setSettledHeight] = useState<number | null>(null);
  const drag = useRef<{ y: number; height: number } | null>(null);
  const moved = useRef(false);

  const panel = (
    <section
      className={`adaptive-filter-panel${isMobile ? " adaptive-filter-sheet" : ""}`}
      id={id}
      role="dialog"
      aria-label="Filter data"
      data-expanded={expanded}
      style={{
        ...((dragHeight ?? settledHeight) !== null
          ? {
              "--filter-sheet-height": `${dragHeight ?? settledHeight}px`,
              "--filter-sheet-min-height": "0px",
            }
          : {}),
      } as CSSProperties}
    >
      {isMobile && <button
        type="button"
        className="adaptive-filter-handle"
        aria-label={expanded ? "Kecilkan panel filter" : "Perbesar panel filter"}
        onPointerDown={(event) => {
          drag.current = { y: event.clientY, height: event.currentTarget.closest(".adaptive-filter-sheet")?.getBoundingClientRect().height ?? window.innerHeight * .58 };
          moved.current = false;
          event.currentTarget.closest(".adaptive-filter-sheet")?.setAttribute("data-dragging", "true");
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerMove={(event) => {
          if (!drag.current) return;
          const delta = event.clientY - drag.current.y;
          const nextHeight = Math.max(0, Math.min(window.innerHeight * .88, drag.current.height - delta));
          setDragHeight(nextHeight);
          if (Math.abs(delta) > 8) moved.current = true;
        }}
        onPointerUp={(event) => {
          if (!drag.current) return;
          const delta = event.clientY - drag.current.y;
          const nextHeight = Math.max(0, Math.min(window.innerHeight * .88, drag.current.height - delta));
          drag.current = null;
          event.currentTarget.closest(".adaptive-filter-sheet")?.removeAttribute("data-dragging");
          setDragHeight(null);
          if (Math.abs(delta) > 10) moved.current = true;
          if (nextHeight < 36) {
            setSettledHeight(null);
            setExpanded(false);
            setOpen(false);
          } else {
            setSettledHeight(nextHeight);
            setExpanded(nextHeight > window.innerHeight * .68);
          }
        }}
        onPointerCancel={(event) => { drag.current = null; event.currentTarget.closest(".adaptive-filter-sheet")?.removeAttribute("data-dragging"); setDragHeight(null); }}
        onClick={() => {
          if (moved.current) { moved.current = false; return; }
          setSettledHeight(null);
          setExpanded((value) => !value);
        }}
      ><span /></button>}
      <div className="adaptive-filter-scroll">
        <header className="adaptive-filter-heading">{title}</header>
        {children}
        <footer className="adaptive-filter-actions">
          <button type="button" className="adaptive-filter-reset" onClick={() => { onReset(); setOpen(false); }}> <RotateCcw size={15} /> Reset</button>
          <button type="button" className="adaptive-filter-apply" onClick={() => { onApply(); setOpen(false); }}>Terapkan Filter</button>
        </footer>
      </div>
    </section>
  );

  return <div className="adaptive-filter-anchor">
    <button type="button" className="adaptive-filter-trigger" aria-expanded={open} aria-controls={id} onClick={() => {
      setOpen((value) => !value);
      if (!open) { setSettledHeight(null); setExpanded(false); }
    }}>
      <Filter size={16} /> Filter{activeCount > 0 && <span className="adaptive-filter-count">{activeCount}</span>}
    </button>
    {open && (isMobile ? createPortal(<>
      <button type="button" className="adaptive-filter-backdrop" aria-label="Tutup filter" onClick={() => setOpen(false)} />
      {panel}
    </>, document.body) : panel)}
  </div>;
}
