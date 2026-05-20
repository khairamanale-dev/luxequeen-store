import { useCountdown } from "@/hooks/use-countdown";

interface Props {
  variant?: "default" | "compact";
}

export function CountdownTimer({ variant = "default" }: Props) {
  const { ended, hours, minutes, seconds } = useCountdown();
  const compact = variant === "compact";

  if (ended) {
    return (
      <div
        className={`inline-flex items-center rounded-full border bg-white/70 backdrop-blur-md shadow-sm ${
          compact ? "px-3 py-1.5" : "px-6 py-3"
        }`}
        style={{ borderColor: "rgba(237, 232, 227, 0.95)" }}
      >
        <span
          className={`font-serif ${compact ? "text-sm" : "text-lg"}`}
          style={{ color: "#B76E79" }}
        >
          Sale Has Ended
        </span>
      </div>
    );
  }

  const Box = ({ value, label }: { value: number; label: string }) => (
    <div className="flex flex-col items-center">
      <div
        className={`rounded-md font-bold font-serif text-white text-center ${
          compact ? "px-2 py-1 text-sm min-w-[2.25rem]" : "px-3 py-2 text-xl min-w-[3rem] rounded-lg"
        }`}
        style={{ backgroundColor: "#C9A84C" }}
      >
        {value.toString().padStart(2, "0")}
      </div>
      {!compact && (
        <span className="text-[10px] mt-1 tracking-widest" style={{ color: "#6B6B6B" }}>
          {label}
        </span>
      )}
    </div>
  );

  return (
    <div
      className={`inline-flex items-center rounded-full border bg-white/70 backdrop-blur-md shadow-sm ${
        compact ? "gap-1 px-3 py-1.5" : "gap-2 px-6 py-3"
      }`}
      style={{ borderColor: "rgba(237, 232, 227, 0.95)" }}
      role="timer"
      aria-live="polite"
    >
      <span
        className={`uppercase font-medium ${compact ? "text-[10px] tracking-[0.2em] mr-1" : "text-xs tracking-widest mr-2"}`}
        style={{ color: "#6B6B6B" }}
      >
        {compact ? "Ends in" : "SALE ENDS IN"}
      </span>
      <Box value={hours} label="HRS" />
      <span className={`font-serif ${compact ? "text-sm" : "text-xl"}`} style={{ color: "#C9A84C" }}>
        :
      </span>
      <Box value={minutes} label="MIN" />
      <span className={`font-serif ${compact ? "text-sm" : "text-xl"}`} style={{ color: "#C9A84C" }}>
        :
      </span>
      <Box value={seconds} label="SEC" />
    </div>
  );
}
