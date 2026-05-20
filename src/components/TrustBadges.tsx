import { Lock, Truck, Undo2 } from "lucide-react";

export function TrustBadges() {
  const badges = [
    { icon: Lock, label: "Secure Checkout" },
    { icon: Truck, label: "Fast UK Shipping" },
    { icon: Undo2, label: "30-Day Money-Back" },
  ];
  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      {badges.map(({ icon: Icon, label }) => (
        <div key={label} className="flex items-center gap-1.5 text-xs" style={{ color: "#6B6B6B" }}>
          <Icon size={14} style={{ color: "#C9A84C" }} />
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
}
