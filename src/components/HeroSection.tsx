import { useEffect, useState } from "react";
import { CountdownTimer } from "./CountdownTimer";

const slides = [
  "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=1920&q=80",
  "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=1920&q=80",
  "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1920&q=80",
  "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1920&q=80",
  "https://images.unsplash.com/photo-1631730486572-226d1f595b68?auto=format&fit=crop&w=1920&q=80",
];

const SLIDE_DURATION = 3000;
const TRANSITION_DURATION = 1500;

export function HeroSection() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    slides.forEach((url) => {
      const i = new Image();
      i.src = url;
    });
    const t = setInterval(() => setIdx((p) => (p + 1) % slides.length), SLIDE_DURATION);
    return () => clearInterval(t);
  }, []);

  return (
    <section
      id="home"
      className="relative w-full overflow-hidden"
      style={{ height: "100vh", minHeight: 640 }}
    >
      {slides.map((url, i) => (
        <div
          key={i}
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${url})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: i === idx ? 1 : 0,
            transition: `opacity ${TRANSITION_DURATION}ms ease-in-out`,
            zIndex: 0,
          }}
        />
      ))}

      {/* subtle dark vignette for overall cohesion */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 45%, rgba(26,26,26,0.25) 0%, rgba(26,26,26,0.55) 100%)",
          zIndex: 1,
        }}
      />

      {/* soft dark gradient overlay just behind the text area */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 50% 48%, rgba(26,26,26,0.45) 0%, rgba(26,26,26,0) 70%)",
          zIndex: 2,
        }}
      />

      {/* foreground content */}
      <div
        className="relative h-full flex flex-col items-center justify-center px-6 text-center"
        style={{ zIndex: 3, paddingBottom: "8vh" }}
      >
        <div className="max-w-4xl">
          <p
            className="text-sm font-medium mb-4"
            style={{ letterSpacing: "0.3em", color: "#F4E8D0" }}
          >
            ✦ Limited Time Only ✦
          </p>
          <h1
            className="luxe-heading font-serif font-bold leading-tight mb-5 tracking-tight"
            style={{
              fontSize: "clamp(3.25rem, 8vw, 7rem)",
              color: "#FDFAF6",
              textShadow: "0 4px 24px rgba(0,0,0,0.45), 0 2px 8px rgba(0,0,0,0.35)",
            }}
          >
            Luxury You Deserve
          </h1>
          <p
            className="text-base md:text-lg max-w-xl mx-auto mb-8 font-light"
            style={{
              color: "rgba(253,250,246,0.92)",
              textShadow: "0 2px 12px rgba(0,0,0,0.35)",
            }}
          >
            Celebrate our 1-Year Anniversary with up to 80% off our most-loved
            premium beauty, wellness & lifestyle collection.
          </p>
          <div className="flex justify-center mb-6">
            <CountdownTimer />
          </div>
          <a
            href="#shop"
            className="btn-primary inline-block px-10 py-4 text-base mt-2"
          >
            Shop The Sale →
          </a>
        </div>
      </div>

      {/* slide indicators */}
      <div
        className="absolute left-0 right-0 flex justify-center gap-2"
        style={{ bottom: 20, zIndex: 4 }}
      >
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setIdx(i)}
            aria-label={`Slide ${i + 1}`}
            style={{
              width: i === idx ? 24 : 8,
              height: 4,
              borderRadius: 2,
              backgroundColor: i === idx ? "#C9A84C" : "rgba(253,250,246,0.45)",
              transition: "all 0.4s ease",
            }}
          />
        ))}
      </div>
    </section>
  );
}
