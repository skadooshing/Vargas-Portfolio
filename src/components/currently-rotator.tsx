"use client";

import { cn } from "@/lib/utils";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import React from "react";

const INTERVAL_MS = 4500;

/**
 * The hero's "Currently:" line. Cycles through several items, pausing while
 * hovered or focused. All items are stacked in one grid cell so the box
 * keeps the height of the longest one and the page never jumps.
 */
export function CurrentlyRotator({ items }: { items: readonly string[] }) {
  const [index, setIndex] = React.useState(0);
  const [paused, setPaused] = React.useState(false);
  const reduceMotion = useReducedMotion();

  React.useEffect(() => {
    if (paused || items.length < 2) return;
    const id = window.setInterval(
      () => setIndex((i) => (i + 1) % items.length),
      INTERVAL_MS
    );
    return () => window.clearInterval(id);
  }, [paused, items.length]);

  return (
    <div
      className="inline-flex max-w-[600px] items-start gap-2 rounded-lg border bg-card px-3 py-2 text-sm"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <span className="relative mt-1.5 flex size-2 shrink-0">
        <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-75 motion-reduce:hidden" />
        <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
      </span>

      <div className="min-w-0 flex-1">
        <span className="font-semibold">Currently:</span>{" "}
        {/* Screen readers get every item once, instead of hearing the rotation. */}
        <span className="sr-only">{items.join(" ")}</span>

        <span className="grid text-muted-foreground" aria-hidden>
          {/* Invisible copies reserve the height of the longest item. */}
          {items.map((item) => (
            <span key={item} className="invisible [grid-area:1/1]">
              {item}
            </span>
          ))}
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={index}
              className="[grid-area:1/1]"
              initial={reduceMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              {items[index]}
            </motion.span>
          </AnimatePresence>
        </span>

        {items.length > 1 && (
          <div className="mt-1.5 flex gap-1.5">
            {items.map((item, i) => (
              <button
                key={item}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Show item ${i + 1} of ${items.length}`}
                aria-current={i === index}
                className={cn(
                  "h-1.5 rounded-full transition-all",
                  i === index
                    ? "w-4 bg-emerald-500"
                    : "w-1.5 bg-muted-foreground/30 hover:bg-muted-foreground/60"
                )}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
