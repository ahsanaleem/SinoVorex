"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { getLenis } from "./islands";
import { track } from "./analytics";
import { QuoteForm } from "./QuoteForm";

export function ContactModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const element = dialog.current;
    if (!open || !element) return;
    const previousFocus = document.activeElement;
    const previousOverflow = document.documentElement.style.overflow;
    const lenis = getLenis();
    lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    element.showModal();
    track("quote_form_open");
    return () => {
      element.close();
      document.documentElement.style.overflow = previousOverflow;
      lenis?.start();
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) previousFocus.focus();
    };
  }, [open]);

  return (
    <dialog ref={dialog} aria-label="Request a quote" data-lenis-prevent
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}
      className="m-auto max-h-[94dvh] w-[calc(100%-24px)] max-w-[680px] overflow-y-auto rounded-[32px] bg-white p-0 text-ink shadow-2xl backdrop:bg-ink/60 backdrop:backdrop-blur-sm">
      {open && <div className="relative p-6 sm:p-10">
        <button type="button" autoFocus onClick={onClose} aria-label="Close quote request"
          className="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full bg-ink/[0.05] text-ink hover:bg-ink hover:text-white">
          <X size={18} />
        </button>
        <QuoteForm onClose={onClose} />
      </div>}
    </dialog>
  );
}
