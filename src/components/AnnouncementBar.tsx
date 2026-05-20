import { useEffect, useRef, useState } from "react";

const FOMO_MESSAGES = [
  "🎉 1-Year Anniversary Sale: Up to 80% Off Today Only!",
  "⚠️ High Demand: Several premium items have already sold out!",
  "✨ Free UK Next-Day Delivery on all orders for the next hour",
  "👑 Join 10,000+ Queens who upgraded their beauty routine",
  "⏳ Hurry! Cart reservations expire in 10 minutes due to traffic",
] as const;

const VISIBLE_MS = 5000;
const FADE_MS = 1300;

export function AnnouncementBar() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    const clearTimers = () => {
      timersRef.current.forEach(clearTimeout);
      timersRef.current = [];
    };

    const schedule = (fn: () => void, delay: number) => {
      const id = setTimeout(fn, delay);
      timersRef.current.push(id);
    };

    const runCycle = () => {
      schedule(() => {
        setVisible(false);
        schedule(() => {
          setIndex((i) => (i + 1) % FOMO_MESSAGES.length);
          setVisible(true);
          schedule(runCycle, VISIBLE_MS);
        }, FADE_MS);
      }, VISIBLE_MS);
    };

    schedule(runCycle, VISIBLE_MS);

    return clearTimers;
  }, []);

  return (
    <div
      className="fixed top-0 left-0 right-0 z-[100] h-10 overflow-hidden text-white text-sm font-semibold flex items-center justify-center px-3"
      style={{ background: "linear-gradient(90deg, #C9A84C, #B76E79)" }}
      role="region"
      aria-label="Store announcements"
    >
      <p
        className="w-full text-center text-xs sm:text-sm leading-snug px-2 transition-opacity ease-in-out"
        style={{
          opacity: visible ? 1 : 0,
          transitionDuration: `${FADE_MS}ms`,
        }}
        aria-live="polite"
      >
        {FOMO_MESSAGES[index]}
      </p>
    </div>
  );
}
