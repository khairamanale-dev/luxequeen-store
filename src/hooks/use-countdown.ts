import { useEffect, useState } from "react";
import { getCountdownEndTime } from "@/lib/countdown";

export function useCountdown() {
  const [endTime] = useState(getCountdownEndTime);
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  const remaining = Math.max(0, endTime - now);
  const ended = remaining === 0;

  return {
    ended,
    hours: Math.floor(remaining / 3600000),
    minutes: Math.floor((remaining % 3600000) / 60000),
    seconds: Math.floor((remaining % 60000) / 1000),
  };
}
