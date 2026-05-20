import { Product } from "@/data/products";
import { MediaCarousel } from "./MediaCarousel";
import { useCart } from "@/context/CartContext";

interface Props {
  product: Product;
  onViewDetails: () => void;
  onSoldOutClick?: () => void;
}

export function ProductCard({ product, onViewDetails, onSoldOutClick }: Props) {
  const { addItem, openCart } = useCart();
  const pct = Math.round(((product.originalPrice - product.salePrice) / product.originalPrice) * 100);
  const oos = product.isOutOfStock;

  const handleAdd = () => {
    addItem({
      id: product.id,
      name: product.name,
      salePrice: product.salePrice,
      image: product.placeholderImages[0],
    });
    openCart();
  };

  const handleCardClick = () => {
    if (oos) onSoldOutClick?.();
    else onViewDetails();
  };

  return (
    <div className="luxe-card flex flex-col overflow-hidden relative">
      <div className="relative cursor-pointer" onClick={handleCardClick}>
        <div className={oos ? "opacity-50" : ""}>
          <MediaCarousel images={product.placeholderImages} video={product.placeholderVideo} />
        </div>
        {oos && (
          <div className="absolute inset-0 bg-black/25 pointer-events-none z-[5]" />
        )}
        <span
          className="absolute top-3 left-3 text-xs font-bold px-2 py-1 rounded-full text-white z-10"
          style={{ backgroundColor: "#B76E79" }}
        >
          {pct}% OFF
        </span>
        {product.badge && !oos && (
          <span
            className="absolute top-3 right-3 z-10 px-3 py-1.5 rounded-full text-[11px] md:text-xs font-medium tracking-[0.06em] backdrop-blur-sm border"
            style={{
              backgroundColor: "rgba(23, 23, 23, 0.78)",
              borderColor: "rgba(255, 255, 255, 0.14)",
              color: "#F2E8CF",
            }}
          >
            {product.badge}
          </span>
        )}
        {oos && (
          <span
            className="absolute top-3 right-3 text-[10px] font-bold px-2 py-1 rounded-full text-white z-10 tracking-widest"
            style={{ backgroundColor: "#1A1A1A" }}
          >
            SOLD OUT
          </span>
        )}
      </div>

      <div className="px-4 pb-5 pt-3 flex flex-col flex-1">
        <h3 className={`font-semibold text-sm leading-snug mb-1 ${oos ? "opacity-60" : ""}`} style={{ color: "#1A1A1A" }}>
          {product.name}
        </h3>
        <p className={`text-xs mb-3 line-clamp-1 ${oos ? "opacity-60" : ""}`} style={{ color: "#6B6B6B" }}>
          {product.shortDescription}
        </p>
        <div className="flex items-baseline gap-2 mb-3">
          <span className="line-through text-sm" style={{ color: "#AAAAAA" }}>
            £{product.originalPrice.toFixed(2)}
          </span>
          <span className="font-bold text-lg" style={{ color: "#B76E79" }}>
            £{product.salePrice.toFixed(2)}
          </span>
        </div>
        {oos ? (
          <div
            className="w-full text-sm py-2 mt-auto text-center font-bold tracking-widest rounded-md cursor-not-allowed text-white"
            style={{ backgroundColor: "#1A1A1A" }}
            onClick={(e) => { e.stopPropagation(); onSoldOutClick?.(); }}
          >
            SOLD OUT
          </div>
        ) : (
          <>
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleAdd();
              }}
              className="btn-primary w-full text-sm py-2 mt-auto"
            >
              Add to Cart
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onViewDetails();
              }}
              className="text-xs underline cursor-pointer mt-2 hidden md:block transition-opacity hover:opacity-70"
              style={{ color: "#C9A84C" }}
            >
              View Details
            </button>
          </>
        )}
      </div>
    </div>
  );
}
