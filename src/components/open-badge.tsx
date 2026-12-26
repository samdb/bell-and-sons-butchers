"use client";

import type { DayHours, WeekHours } from "@/content/site";
import { openStatus } from "@/lib/hours";
import { useNow } from "@/lib/use-now";

export function OpenBadge({
  week,
  exceptions,
}: {
  week: WeekHours;
  exceptions?: Record<string, DayHours>;
}) {
  const now = useNow();
  // Reserve the line's height so nothing jumps when the time arrives.
  if (now === null) return <p className="h-6" aria-hidden />;

  const status = openStatus(now, week, exceptions);
  return (
    <p className="flex h-6 items-center gap-2 text-sm font-bold">
      <span
        className={`size-2 rounded-full ${status.open ? "bg-open" : "bg-oxblood"}`}
        aria-hidden
      />
      {status.label}
    </p>
  );
}
