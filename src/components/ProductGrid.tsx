import { useState } from "react";
import { products } from "@/data/products";
import { ProductCard } from "./ProductCard";
import { ProductDetailModal } from "./ProductDetailModal";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";

export function ProductGrid() {
  const [openId, setOpenId] = useState<number | null>(null);
  const [soldOutOpen, setSoldOutOpen] = useState(false);
  const openProduct = products.find((p) => p.id === openId) ?? null;

  return (
    <section id="shop" className="py-24 px-4" style={{ backgroundColor: "#FDFAF6" }}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p
            className="uppercase text-sm mb-3 tracking-widest"
            style={{ color: "#B76E79" }}
          >
            🎁 Anniversary Edit
          </p>
          <h2 className="luxe-heading font-serif text-5xl mb-3 tracking-wide" style={{ color: "#1A1A1A" }}>
            Shop The Collection
          </h2>
          <p className="text-lg tracking-wide" style={{ color: "#6B6B6B" }}>
            Prices you won't believe. Quality you'll never forget.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((p) => (
            <ProductCard
              key={p.id}
              product={p}
              onViewDetails={() => setOpenId(p.id)}
              onSoldOutClick={() => setSoldOutOpen(true)}
            />
          ))}
        </div>
      </div>

      {openProduct && (
        <ProductDetailModal product={openProduct} onClose={() => setOpenId(null)} />
      )}

      <Dialog open={soldOutOpen} onOpenChange={setSoldOutOpen}>
        <DialogContent className="luxe-glass border-neutral-100/90 backdrop-blur-xl" style={{ backgroundColor: "rgba(253,250,246,0.92)" }}>
          <DialogHeader>
            <DialogTitle className="font-serif text-3xl" style={{ color: "#1A1A1A" }}>
              Oops! Too late.
            </DialogTitle>
            <DialogDescription className="text-base pt-2" style={{ color: "#6B6B6B" }}>
              This item completely sold out due to unprecedented viral demand.
              Shop the remaining anniversary items before they're gone!
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <button
              onClick={() => setSoldOutOpen(false)}
              className="btn-primary w-full py-3"
            >
              Shop Available Items
            </button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  );
}
