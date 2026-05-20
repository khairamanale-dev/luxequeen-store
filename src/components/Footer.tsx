import { Instagram, Music2, Heart } from "lucide-react";
import { LuxeQueenLogo } from "./LuxeQueenLogo";

export function Footer() {
  const cols = [
    {
      title: "Shop",
      links: ["All Products", "Hair Tools", "Skincare", "Wellness", "Jewellery", "Home & Silk"],
    },
    {
      title: "Help",
      links: ["FAQ", "Shipping Policy", "Returns & Refunds", "Contact Us", "Track My Order"],
    },
  ];

  return (
    <footer id="contact" style={{ backgroundColor: "#1A1A1A" }} className="py-16 px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
        <div>
          <LuxeQueenLogo size="lg" />
          <p className="text-sm mt-3" style={{ color: "#AAAAAA" }}>
            Luxury Redefined. Prices Reimagined.
          </p>
          <div className="flex gap-3 mt-5">
            {[Instagram, Music2, Heart].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="w-9 h-9 rounded-full flex items-center justify-center transition-colors"
                style={{ backgroundColor: "#2A2A2A", color: "#C9A84C" }}
                aria-label="Social"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        {cols.map((c) => (
          <div key={c.title}>
            <h4
              className="font-semibold mb-4 tracking-widest text-xs uppercase"
              style={{ color: "#ffffff" }}
            >
              {c.title}
            </h4>
            <ul className="space-y-2">
              {c.links.map((l) => (
                <li key={l}>
                  <a
                    href="#"
                    className="text-sm transition-colors"
                    style={{ color: "#AAAAAA" }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "#C9A84C")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "#AAAAAA")}
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <h4
            className="font-semibold mb-4 tracking-widest text-xs uppercase"
            style={{ color: "#ffffff" }}
          >
            Stay In The Loop
          </h4>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex flex-col gap-3"
          >
            <input
              type="email"
              placeholder="Enter your email"
              className="rounded-full px-4 py-2 text-sm focus:outline-none"
              style={{
                backgroundColor: "#2A2A2A",
                border: "1px solid #3A3A3A",
                color: "white",
              }}
            />
            <button type="submit" className="btn-primary py-2 px-5 text-sm">
              Subscribe
            </button>
          </form>
        </div>
      </div>

      <div
        className="max-w-7xl mx-auto mt-12 pt-6 border-t flex flex-col md:flex-row md:justify-between gap-2 text-xs"
        style={{ borderColor: "#2A2A2A", color: "#555555" }}
      >
        <span>© 2025 LuxeQueen. All Rights Reserved.</span>
        <span>Designed with ♥ in the UK</span>
      </div>
    </footer>
  );
}
