"use client";

import type { ReactNode } from "react";

import { londonNow } from "@/lib/hours";
import { useNow } from "@/lib/use-now";

/** Shows its children until the given London date (ISO), then hides them. */
export function Until({ date, children }: { date: string; children: ReactNode }) {
  const now = useNow();
  if (now !== null && londonNow(now).isoDate >= date) return null;
  return children;
}

/** Marks the row for today in a list of dated rows. */
export function TodayRow({
  date,
  children,
}: {
  date: string;
  children: ReactNode;
}) {
  const now = useNow();
  const isToday = now !== null && londonNow(now).isoDate === date;
  return (
    <li
      className={`flex break-inside-avoid justify-between gap-6 border-b border-ink/10 py-2 ${
        isToday ? "font-bold" : ""
      }`}
      aria-current={isToday ? "date" : undefined}
    >
      {children}
    </li>
  );
}
