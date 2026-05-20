import { useState, useEffect } from "react";
import { X, Minus, Plus, Star } from "lucide-react";
import { Product } from "@/data/products";
import { MediaCarousel } from "./MediaCarousel";
import { CountdownTimer } from "./CountdownTimer";
import { TrustBadges } from "./TrustBadges";
import { useCart } from "@/context/CartContext";

interface Props {
  product: Product;
  onClose: () => void;
}

export function ProductDetailModal({ product, onClose }: Props) {
  const [qty, setQty] = useState(1);
  const { addItem, openCart } = useCart();
  const pct = Math.round(((product.originalPrice - product.salePrice) / product.originalPrice) * 100);
  const savings = product.originalPrice - product.salePrice;

  useEffect(() => {
    const onEsc = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onEsc);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onEsc);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const handleAdd = () => {
    addItem({
      id: product.id,
      name: product.name,
      salePrice: product.salePrice,
      image: product.placeholderImages[0],
    }, qty);
    onClose();
    openCart();
  };

  return (
    <div
      className="fixed inset-0 z-[150] flex md:items-center items-end justify-center bg-black/45 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto md:rounded-3xl rounded-t-3xl border border-neutral-100/90 backdrop-blur-xl shadow-2xl"
        style={{ backgroundColor: "rgba(253,250,246,0.94)" }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full flex items-center justify-center"
          style={{ backgroundColor: "#EDE8E3" }}
          aria-label="Close"
        >
          <X size={18} />
        </button>

        <div className="grid md:grid-cols-2 grid-cols-1">
          <div className="md:rounded-l-3xl rounded-t-3xl md:rounded-tr-none overflow-hidden">
            <MediaCarousel
              images={product.placeholderImages}
              video={product.placeholderVideo}
              rounded=""
            />
          </div>

          <div className="p-8 flex flex-col">
            <p className="text-xs uppercase tracking-widest mb-2" style={{ color: "#B76E79" }}>
              {product.category}
            </p>
            <h2 className="luxe-heading font-serif text-3xl font-light mb-3 tracking-wide" style={{ color: "#1A1A1A" }}>
              {product.name}
            </h2>

            <div className="flex items-center gap-2 mb-4">
              <div className="flex" style={{ color: "#C9A84C" }}>
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill="#C9A84C" stroke="#C9A84C" />
                ))}
              </div>
              <span className="text-sm" style={{ color: "#6B6B6B" }}>(247 reviews)</span>
            </div>

            <p className="text-base leading-relaxed mb-6" style={{ color: "#3A3A3A" }}>
              {product.longDescription}
            </p>

            <div className="mb-6">
              <div className="flex items-baseline gap-3">
                <span className="line-through text-xl" style={{ color: "#AAAAAA" }}>
                  £{product.originalPrice.toFixed(2)}
                </span>
                <span className="font-serif font-bold text-4xl" style={{ color: "#B76E79" }}>
                  £{product.salePrice.toFixed(2)}
                </span>
              </div>
              <span
                className="inline-block mt-2 px-3 py-1 rounded-full text-sm font-medium"
                style={{ backgroundColor: "#F4D9D0", color: "#B76E79" }}
              >
                You Save: £{savings.toFixed(2)} ({pct}% Off)
              </span>
            </div>

            <div className="flex items-center gap-4 mb-4">
              <div
                className="flex items-center border rounded-full overflow-hidden"
                style={{ borderColor: "#EDE8E3" }}
              >
                <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="px-3 py-2" aria-label="Decrease">
                  <Minus size={14} />
                </button>
                <span className="px-4 font-semibold">{qty}</span>
                <button onClick={() => setQty((q) => q + 1)} className="px-3 py-2" aria-label="Increase">
                  <Plus size={14} />
                </button>
              </div>
            </div>

            <button onClick={handleAdd} className="btn-primary w-full py-4 text-base mb-4">
              Add to Cart
            </button>

            <div className="flex justify-center mb-4">
              <CountdownTimer />
            </div>

            <div className="mb-6">
              <TrustBadges />
            </div>

            <div className="border-t pt-6 mb-4" style={{ borderColor: "#EDE8E3" }}>
              <h4 className="font-semibold text-sm uppercase tracking-widest mb-3" style={{ color: "#1A1A1A" }}>
                What's Included
              </h4>
              <ul className="space-y-1.5">
                {product.included.map((i, idx) => (
                  <li key={idx} className="text-sm flex gap-2" style={{ color: "#3A3A3A" }}>
                    <span style={{ color: "#C9A84C" }}>✓</span> {i}
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t pt-6" style={{ borderColor: "#EDE8E3" }}>
              <h4 className="font-semibold text-sm uppercase tracking-widest mb-3" style={{ color: "#1A1A1A" }}>
                Key Benefits
              </h4>
              <ul className="space-y-1.5">
                {product.benefits.map((b, idx) => (
                  <li key={idx} className="text-sm flex gap-2" style={{ color: "#3A3A3A" }}>
                    <span style={{ color: "#B76E79" }}>★</span> {b}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
