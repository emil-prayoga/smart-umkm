"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";

const MOBILE_DRAWER_QUERY = "(max-width: 767px)";

function subscribeToMobileLayout(onChange: () => void) {
  const query = window.matchMedia(MOBILE_DRAWER_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function getMobileLayoutSnapshot() {
  return window.matchMedia(MOBILE_DRAWER_QUERY).matches;
}

function getServerLayoutSnapshot() {
  return false;
}

interface SideDrawerProps {
  title: string;
  description?: string;
  icon?: ReactNode;
  onClose: () => void;
  children: ReactNode;
}

export default function SideDrawer({
  title,
  description,
  icon,
  onClose,
  children,
}: SideDrawerProps) {
  const drawerId = useId();
  const drawerRef = useRef<HTMLElement>(null);
  const onCloseRef = useRef(onClose);
  const handleDragRef = useRef<{ startY: number; startHeight: number; wasExpanded: boolean } | null>(null);
  const didDragHandleRef = useRef(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const isMobile = useSyncExternalStore(
    subscribeToMobileLayout,
    getMobileLayoutSnapshot,
    getServerLayoutSnapshot
  );

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null;
    const drawer = drawerRef.current;
    const focusable = drawer?.querySelector<HTMLElement>(
      'form a[href], form button:not([disabled]), form input:not([disabled]), form select:not([disabled]), form textarea:not([disabled])'
    ) ?? drawer?.querySelector<HTMLElement>(".side-drawer-close");
    (focusable ?? drawer)?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onCloseRef.current();
        return;
      }

    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      previousFocus?.focus();
    };
  }, [isMobile]);

  const panel = (
    <section
      ref={drawerRef}
      className="app-shell side-drawer-panel"
      data-expanded={isExpanded}
      role="dialog"
      aria-modal="false"
      aria-labelledby={`${drawerId}-title`}
      aria-describedby={description ? `${drawerId}-description` : undefined}
      tabIndex={-1}
    >
      <button
        type="button"
        className="side-drawer-handle"
        aria-label={isExpanded ? "Kecilkan panel" : "Perbesar panel"}
        onPointerDown={(event) => {
          handleDragRef.current = {
            startY: event.clientY,
            startHeight: drawerRef.current?.getBoundingClientRect().height ?? window.innerHeight * 0.58,
            wasExpanded: isExpanded,
          };
          didDragHandleRef.current = false;
          drawerRef.current?.setAttribute("data-dragging", "true");
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerMove={(event) => {
          const drag = handleDragRef.current;
          if (!drag) return;

          const nextHeight = Math.max(
            window.innerHeight * 0.25,
            Math.min(window.innerHeight * 0.78, drag.startHeight + drag.startY - event.clientY)
          );
          drawerRef.current?.style.setProperty("--sheet-drag-height", `${nextHeight}px`);
          if (Math.abs(event.clientY - drag.startY) > 10) didDragHandleRef.current = true;
        }}
        onPointerUp={(event) => {
          const drag = handleDragRef.current;
          handleDragRef.current = null;
          drawerRef.current?.removeAttribute("data-dragging");
          drawerRef.current?.style.removeProperty("--sheet-drag-height");
          if (!drag) return;

          const distance = event.clientY - drag.startY;
          const releasedHeight = drag.startHeight - distance;
          if (Math.abs(distance) < 10) return;
          didDragHandleRef.current = true;

          if (distance < -48 || releasedHeight > window.innerHeight * 0.73) {
            setIsExpanded(true);
          } else if (distance > 150) {
            onCloseRef.current();
          } else if (distance > 48 || (drag.wasExpanded && releasedHeight < window.innerHeight * 0.73)) {
            if (drag.wasExpanded) setIsExpanded(false);
            else onCloseRef.current();
          }
        }}
        onPointerCancel={() => {
          handleDragRef.current = null;
          drawerRef.current?.removeAttribute("data-dragging");
          drawerRef.current?.style.removeProperty("--sheet-drag-height");
        }}
        onClick={() => {
          if (didDragHandleRef.current) {
            didDragHandleRef.current = false;
            return;
          }
          setIsExpanded((expanded) => !expanded);
        }}
      >
        <span aria-hidden="true" />
      </button>
      <header className="side-drawer-header">
        <div className="side-drawer-heading">
          {icon && <span className="side-drawer-icon" aria-hidden="true">{icon}</span>}
          <div>
            <h2 id={`${drawerId}-title`}>{title}</h2>
            {description && <p id={`${drawerId}-description`}>{description}</p>}
          </div>
        </div>
        <button
          type="button"
          className="side-drawer-close"
          onClick={onClose}
          aria-label="Tutup panel"
        >
          <X size={18} aria-hidden="true" />
        </button>
      </header>
      <div className="side-drawer-content">{children}</div>
    </section>
  );

  // A portal keeps the mobile sheet anchored to the viewport outside the app's scroll container.
  return isMobile
    ? createPortal(
        <>
          <button
            type="button"
            className="side-drawer-backdrop"
            aria-label="Tutup panel"
            onClick={onClose}
          />
          {panel}
        </>,
        document.body
      )
    : panel;
}
