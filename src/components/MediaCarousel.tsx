import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface MediaCarouselProps {
  images: string[];
  video?: string;
  aspect?: string;
  rounded?: string;
}

export function MediaCarousel({
  images,
  video,
  aspect = "aspect-square",
  rounded = "rounded-t-2xl",
}: MediaCarouselProps) {
  const media: { type: "image" | "video"; src: string }[] = [
    ...images.map((src) => ({ type: "image" as const, src })),
    ...(video ? [{ type: "video" as const, src: video }] : []),
  ];
  const [idx, setIdx] = useState(0);

  const go = (n: number) => setIdx((idx + n + media.length) % media.length);

  return (
    <div className={`relative overflow-hidden ${aspect} ${rounded} group bg-[#F4D9D0]`}>
      {media.map((m, i) => (
        <div
          key={i}
          className="absolute inset-0 transition-opacity duration-300"
          style={{ opacity: i === idx ? 1 : 0, pointerEvents: i === idx ? "auto" : "none" }}
        >
          {m.type === "image" ? (
            <img
              src={m.src}
              alt=""
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
          ) : (
            <video
              src={m.src}
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover"
            />
          )}
        </div>
      ))}

      {media.length > 1 && (
        <>
          <button
            onClick={(e) => { e.stopPropagation(); go(-1); }}
            className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/80 flex items-center justify-center shadow hover:bg-white"
            aria-label="Previous"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); go(1); }}
            className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/80 flex items-center justify-center shadow hover:bg-white"
            aria-label="Next"
          >
            <ChevronRight size={16} />
          </button>
          <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-1.5">
            {media.map((_, i) => (
              <button
                key={i}
                onClick={(e) => { e.stopPropagation(); setIdx(i); }}
                className="w-2 h-2 rounded-full transition-all"
                style={{
                  backgroundColor: i === idx ? "#C9A84C" : "rgba(255,255,255,0.7)",
                  width: i === idx ? 16 : 8,
                }}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
