import { X, Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { TrustBadges } from "./TrustBadges";

export function CartDrawer() {
  const { items, isOpen, closeCart, subtotal, updateQuantity, removeItem, count } = useCart();

  return (
    <>
      <div
        className={`fixed inset-0 z-[199] bg-black/40 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={closeCart}
      />
      <aside
        className="fixed top-0 right-0 h-full w-full sm:w-[400px] z-[200] shadow-2xl flex flex-col transition-transform duration-300 border-l border-neutral-100/90 backdrop-blur-xl"
        style={{
          backgroundColor: "rgba(253,250,246,0.94)",
          transform: isOpen ? "translateX(0)" : "translateX(100%)",
        }}
      >
        <div className="flex items-center justify-between p-6 border-b" style={{ borderColor: "#EDE8E3" }}>
          <div>
            <h3 className="font-serif text-2xl" style={{ color: "#1A1A1A" }}>Your Bag</h3>
            <p className="text-sm" style={{ color: "#6B6B6B" }}>
              {count} {count === 1 ? "item" : "items"}
            </p>
          </div>
          <button onClick={closeCart} aria-label="Close cart" className="p-2">
            <X size={22} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center">
              <ShoppingBag size={64} style={{ color: "#EDE8E3" }} className="mb-4" />
              <p className="font-serif text-xl mb-6" style={{ color: "#1A1A1A" }}>
                Your bag is empty — let's fix that!
              </p>
              <a
                href="#shop"
                onClick={closeCart}
                className="btn-primary inline-block px-8 py-3 text-sm"
              >
                Shop The Sale
              </a>
            </div>
          ) : (
            <ul className="space-y-5">
              {items.map((item) => (
                <li key={item.id} className="flex gap-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 rounded-xl object-cover"
                  />
                  <div className="flex-1 flex flex-col">
                    <p className="font-medium text-sm" style={{ color: "#1A1A1A" }}>
                      {item.name}
                    </p>
                    <p className="font-bold text-sm mt-1" style={{ color: "#B76E79" }}>
                      £{item.salePrice.toFixed(2)}
                    </p>
                    <div className="flex items-center justify-between mt-auto">
                      <div
                        className="flex items-center border rounded-full"
                        style={{ borderColor: "#EDE8E3" }}
                      >
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="px-2 py-1"
                          aria-label="Decrease"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="px-3 text-sm font-semibold">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="px-2 py-1"
                          aria-label="Increase"
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                      <button
                        onClick={() => removeItem(item.id)}
                        aria-label="Remove"
                        style={{ color: "#B76E79" }}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t p-6 space-y-4" style={{ borderColor: "#EDE8E3" }}>
            <div className="flex items-baseline justify-between">
              <span className="font-serif text-xl font-semibold">Subtotal</span>
              <span className="font-serif text-xl font-semibold" style={{ color: "#B76E79" }}>
                £{subtotal.toFixed(2)}
              </span>
            </div>
            <p className="text-xs" style={{ color: "#6B6B6B" }}>
              ✓ Free UK Shipping Included
            </p>
            <a
              href="#payment-link"
              target="_blank"
              className="btn-primary block w-full py-4 text-base text-center"
            >
              Proceed to Checkout
            </a>
            <TrustBadges />
          </div>
        )}
      </aside>
    </>
  );
}
