import { Star } from "lucide-react";

const testimonials = [
  {
    quote:
      "I genuinely cannot believe I got the LED mask for £49. I paid £180 for a similar one last year at a med spa. My skin has never looked better.",
    name: "Amelia R.",
  },
  {
    quote:
      "The mulberry silk set arrived beautifully packaged and has completely transformed my morning hair routine. Worth every single penny and more.",
    name: "Sophia L.",
  },
  {
    quote:
      "I was skeptical about the IPL handset but after 6 weeks I can see a real difference. The ice-cooling feature is genuinely incredible. Absolutely love it.",
    name: "Isabelle M.",
  },
];

export function SocialProof() {
  const stats = [
    { value: "50,000+", label: "Happy Customers" },
    { value: "4.9 / 5", label: "Average Rating" },
    { value: "98%", label: "Would Recommend" },
    { value: "1 Year", label: "Trusted Since" },
  ];

  return (
    <>
      <section className="py-12 px-4" style={{ backgroundColor: "#1A1A1A" }}>
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((s) => (
            <div key={s.label}>
              <p className="font-serif text-4xl mb-1" style={{ color: "#C9A84C" }}>
                {s.value}
              </p>
              <p className="text-sm uppercase tracking-widest" style={{ color: "#AAAAAA" }}>
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section id="about" className="py-24 px-4" style={{ backgroundColor: "#FDFAF6" }}>
        <div className="max-w-7xl mx-auto">
          <h2 className="font-serif text-4xl text-center mb-12" style={{ color: "#1A1A1A" }}>
            Real Women. Real Results.
          </h2>
          <div className="flex md:grid md:grid-cols-3 gap-6 overflow-x-auto snap-x snap-mandatory pb-4 -mx-4 px-4">
            {testimonials.map((t, i) => (
              <div
                key={i}
                className="luxe-card p-8 min-w-[85%] md:min-w-0 snap-center"
              >
                <div className="flex mb-4" style={{ color: "#C9A84C" }}>
                  {[...Array(5)].map((_, idx) => (
                    <Star key={idx} size={16} fill="#C9A84C" stroke="#C9A84C" />
                  ))}
                </div>
                <p className="italic text-base mb-6" style={{ color: "#3A3A3A" }}>
                  "{t.quote}"
                </p>
                <p className="font-semibold" style={{ color: "#1A1A1A" }}>
                  {t.name}
                </p>
                <p className="text-xs" style={{ color: "#C9A84C" }}>
                  ✓ Verified Buyer
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
