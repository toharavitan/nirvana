"use client";

import dynamic from "next/dynamic";
import { useRef, useState, type ComponentPropsWithoutRef } from "react";
import { createPortal } from "react-dom";

import type { Book, Booking } from "./GuideBook";

// The book (and the flip engine it pulls in) touches the DOM at load, so it is
// only ever loaded in the browser, and only once opened.
const GuideBook = dynamic(
  () => import("./GuideBook").then((m) => m.GuideBook),
  { ssr: false },
);

/**
 * A trigger button that opens a flip-book (the concierge guide, the house
 * manual, …). The book is code-split and mounted only when opened, at the end
 * of <body> so nothing around the trigger can trap or cover it. Every prop
 * other than the book's own is spread onto the trigger.
 */
export function GuideFlipbook({
  book,
  page = 1,
  bookings,
  children,
  ...rest
}: {
  book: Book;
  /** The page to open on, counted from 1. */
  page?: number;
  bookings?: readonly Booking[];
} & ComponentPropsWithoutRef<"button">) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        {...rest}
      >
        {children}
      </button>

      {open
        ? createPortal(
            <GuideBook
              book={book}
              initialPage={page - 1}
              bookings={bookings}
              onClose={() => {
                setOpen(false);
                triggerRef.current?.focus();
              }}
            />,
            document.body,
          )
        : null}
    </>
  );
}
