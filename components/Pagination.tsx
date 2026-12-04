"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import type { FormEvent } from "react";
import { useId } from "react";

interface PaginationProps {
  page: number;
  pageSize: number;
  totalItems: number;
  onPageChange: (page: number) => void;
  label: string;
}

export default function Pagination({
  page,
  pageSize,
  totalItems,
  onPageChange,
  label,
}: PaginationProps) {
  const inputId = useId();
  const pageCount = Math.ceil(totalItems / pageSize);

  if (totalItems === 0) return null;

  const start = (page - 1) * pageSize + 1;
  const end = Math.min(page * pageSize, totalItems);
  const buttonClass =
    "inline-flex h-9 min-w-9 items-center justify-center rounded-lg border border-neutral-800 bg-neutral-900 px-2 text-xs font-semibold text-neutral-300 transition-colors hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-40";

  const handleJump = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const requestedPage = Number(new FormData(event.currentTarget).get("page"));
    if (!Number.isInteger(requestedPage) || requestedPage < 1) return;
    onPageChange(Math.min(requestedPage, pageCount));
  };

  return (
    <nav
      aria-label={`Paginasi ${label}`}
      className="flex flex-col gap-3 border-t border-neutral-800 pt-4 sm:flex-row sm:items-center sm:justify-between"
    >
      <p className="text-xs text-neutral-500" aria-live="polite">
        Menampilkan <span className="font-semibold text-neutral-300">{start}–{end}</span> dari {totalItems} {label}
      </p>
      {pageCount > 1 && (
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            className={buttonClass}
            onClick={() => onPageChange(page - 1)}
            disabled={page === 1}
            aria-label="Halaman sebelumnya"
          >
            <ChevronLeft size={15} />
          </button>
          <span
            className="inline-flex h-9 min-w-9 items-center justify-center rounded-lg border border-[#174A3A] bg-[#174A3A] px-2 text-xs font-semibold text-[#FCFBF7]"
            aria-current="page"
            aria-label={`Halaman saat ini ${page}`}
          >
            {page}
          </span>
          <button
            type="button"
            className={buttonClass}
            onClick={() => onPageChange(page + 1)}
            disabled={page === pageCount}
            aria-label="Halaman berikutnya"
          >
            <ChevronRight size={15} />
          </button>
          <form key={page} onSubmit={handleJump} className="flex items-center gap-1.5">
            <label htmlFor={inputId} className="whitespace-nowrap text-xs text-neutral-500">Page</label>
            <input
              id={inputId}
              name="page"
              type="number"
              min={1}
              step={1}
              defaultValue={page}
              inputMode="numeric"
              aria-label={`Lompat ke halaman 1 sampai ${pageCount}`}
              className="h-9 w-14 rounded-lg border border-neutral-800 bg-neutral-900 px-2 text-center text-sm font-semibold text-neutral-200 outline-none focus-visible:border-[#174A3A] focus-visible:ring-2 focus-visible:ring-[#174A3A]/30"
            />
            <span className="whitespace-nowrap text-xs text-neutral-500">of {pageCount}</span>
          </form>
        </div>
      )}
    </nav>
  );
}
