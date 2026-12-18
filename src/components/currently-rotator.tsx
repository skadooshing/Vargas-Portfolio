"use client";

import { cn } from "@/lib/utils";
import { useReducedMotion } from "framer-motion";
import React from "react";

const TYPE_MS = 35; // per character while typing
const DELETE_MS = 15; // per character while deleting
const HOLD_MS = 2500; // how long a finished line stays up
const GAP_MS = 300; // pause on the empty line before typing the next one
const REDUCED_MOTION_MS = 5000; // switch interval with animations off

type Phase = "typing" | "holding" | "deleting";

/**
 * The hero's "Currently:" line. Types each item out, holds it, deletes it,
 * then types the next. Pauses while hovered or focused. All items are
 * stacked invisibly in one grid cell so the box keeps the height of the
 * longest item and the page never jumps.
 */
export function CurrentlyRotator({ items }: { items: readonly string[] }) {
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = React.useState(0);
  const [chars, setChars] = React.useState(0);
  const [phase, setPhase] = React.useState<Phase>("typing");
  const [paused, setPaused] = React.useState(false);

  const text = items[index] ?? "";

  React.useEffect(() => {
    if (paused || items.length === 0) return;

    // With animations turned off: show whole lines and swap them.
    if (reduceMotion) {
      if (items.length < 2) return;
      const id = window.setTimeout(
        () => setIndex((i) => (i + 1) % items.length),
        REDUCED_MOTION_MS
      );
      return () => window.clearTimeout(id);
    }

    let delay: number;
    let step: () => void;

    if (phase === "typing") {
      if (chars < text.length) {
        delay = TYPE_MS;
        step = () => setChars((c) => c + 1);
      } else {
        delay = 0;
        step = () => setPhase("holding");
      }
    } else if (phase === "holding") {
      if (items.length < 2) return; // a single item just stays up
      delay = HOLD_MS;
      step = () => setPhase("deleting");
    } else if (chars > 0) {
      delay = DELETE_MS;
      step = () => setChars((c) => c - 1);
    } else {
      delay = GAP_MS;
      step = () => {
        setIndex((i) => (i + 1) % items.length);
        setPhase("typing");
      };
    }

    const id = window.setTimeout(step, delay);
    return () => window.clearTimeout(id);
  }, [paused, reduceMotion, phase, chars, text.length, items.length]);

  const shown = reduceMotion ? text : text.slice(0, chars);
  const cursorSolid = phase !== "holding";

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
        {/* Screen readers get every item once, instead of each keystroke. */}
        <span className="sr-only">{items.join(" ")}</span>

        <span className="grid text-muted-foreground" aria-hidden>
          {/* Invisible copies reserve the height of the longest item. */}
          {items.map((item) => (
            <span key={item} className="invisible [grid-area:1/1]">
              {item}
              <span className="ml-0.5 inline-block w-[2px]" />
            </span>
          ))}
          <span className="[grid-area:1/1]">
            {shown}
            {!reduceMotion && (
              <span
                className={cn(
                  "ml-0.5 inline-block h-[1.1em] w-[2px] translate-y-[0.2em] bg-emerald-500",
                  !cursorSolid && "animate-[caret-blink_1s_steps(1)_infinite]"
                )}
              />
            )}
          </span>
        </span>
      </div>
    </div>
  );
}
