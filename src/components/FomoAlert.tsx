import { useEffect, useState } from "react";
import { Sparkles, X } from "lucide-react";

type Phase = "hidden" | "shown" | "exiting" | "gone";

const FADE_MS = 600;

export function FomoAlert() {
  const [phase, setPhase] = useState<Phase>("hidden");

  useEffect(() => {
    const showTimer = setTimeout(() => setPhase("shown"), 2000);
    const hideTimer = setTimeout(() => setPhase("exiting"), 7000);
    return () => {
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  useEffect(() => {
    if (phase !== "exiting") return;
    const t = setTimeout(() => setPhase("gone"), FADE_MS);
    return () => clearTimeout(t);
  }, [phase]);

  if (phase === "gone") return null;

  const isVisible = phase === "shown" || phase === "exiting";

  return (
    <div
      className="fixed top-0 left-0 right-0 z-[100] flex justify-center px-4 pointer-events-none"
      style={{
        transform: isVisible ? "translateY(16px)" : "translateY(-120%)",
        opacity: phase === "exiting" ? 0 : isVisible ? 1 : 0,
        transition: `transform ${FADE_MS}ms cubic-bezier(0.22, 1, 0.36, 1), opacity ${FADE_MS}ms ease`,
      }}
      role="status"
      aria-live="polite"
    >
      <div
        className="pointer-events-auto flex items-center gap-3 max-w-2xl w-full px-5 py-3 rounded-full shadow-2xl border backdrop-blur-xl"
        style={{
          backgroundColor: "rgba(26,26,26,0.88)",
          borderColor: "rgba(201, 168, 76, 0.55)",
          color: "#FDFAF6",
        }}
      >
        <span
          className="inline-flex items-center justify-center rounded-full w-7 h-7 shrink-0"
          style={{ backgroundColor: "#C9A84C", color: "#1A1A1A" }}
        >
          <Sparkles size={14} strokeWidth={2.25} aria-hidden />
        </span>
        <p className="text-sm leading-snug flex-1">
          <span className="font-bold" style={{ color: "#E8C97A" }}>
            High Demand Alert:
          </span>{" "}
          Several anniversary items have already sold out. Secure your cart now!
        </p>
        <button
          onClick={() => setPhase("exiting")}
          className="shrink-0 opacity-70 hover:opacity-100 transition"
          aria-label="Dismiss"
        >
          <X size={16} />
        </button>
      </div>
    </div>
  );
}
