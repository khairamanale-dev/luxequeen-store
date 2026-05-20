import { useEffect, useState } from "react";
import { CountdownTimer } from "./CountdownTimer";

const HEADER_OFFSET_PX = 104;

export function StickyCountdownBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("home");
    if (!hero) return;

    const observer = new IntersectionObserver(
      ([entry]) => setVisible(!entry.isIntersecting),
      { threshold: 0, rootMargin: "-1px 0px 0px 0px" },
    );

    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className="fixed left-0 right-0 z-[98] border-b pointer-events-none"
      style={{
        top: HEADER_OFFSET_PX,
        borderColor: "rgba(237, 232, 227, 0.85)",
        backgroundColor: "rgba(253, 250, 246, 0.72)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(-100%)",
        transition:
          "opacity 450ms cubic-bezier(0.22, 1, 0.36, 1), transform 450ms cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      aria-hidden={!visible}
    >
      <div className="max-w-7xl mx-auto px-4 h-11 flex items-center justify-between gap-3 pointer-events-auto">
        <p
          className="hidden sm:block text-[10px] uppercase tracking-[0.28em] font-medium shrink-0"
          style={{ color: "#6B6B6B" }}
        >
          Anniversary Sale
        </p>
        <div className="flex-1 flex justify-center min-w-0">
          <CountdownTimer variant="compact" />
        </div>
        <a
          href="#shop"
          className="hidden sm:inline-flex text-[10px] uppercase tracking-[0.2em] font-semibold shrink-0 transition-opacity hover:opacity-70"
          style={{ color: "#C9A84C" }}
        >
          Shop Now →
        </a>
      </div>
    </div>
  );
}
