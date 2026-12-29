"use client";

import { useEffect, useState } from "react";

export function LocalTime({ timeZone }: { timeZone: string }) {
  const [time, setTime] = useState("");
  useEffect(() => {
    const format = new Intl.DateTimeFormat("en-NZ", {
      timeZone, weekday: "short", hour: "numeric", minute: "2-digit",
    });
    let timer: number;
    function update() {
      const now = Date.now();
      setTime(format.format(now));
      timer = window.setTimeout(update, 60000 - now % 60000);
    }
    update();
    return () => window.clearTimeout(timer);
  }, [timeZone]);

  return <span style={{ fontVariantNumeric: "tabular-nums" }}>{time || "Local time"}</span>;
}
