import { createFileRoute } from "@tanstack/react-router";
import { CartProvider } from "@/context/CartContext";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { ProductGrid } from "@/components/ProductGrid";
import { SocialProof } from "@/components/SocialProof";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { ScrollToTop } from "@/components/ScrollToTop";
import { FomoAlert } from "@/components/FomoAlert";
import { StickyCountdownBar } from "@/components/StickyCountdownBar";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "LuxeQueen — Luxury Beauty, Wellness & Lifestyle | Up to 80% Off" },
      {
        name: "description",
        content:
          "Celebrate our 1-Year Anniversary at LuxeQueen with up to 80% off premium beauty, wellness & lifestyle. Free UK shipping. Luxury redefined, prices reimagined.",
      },
    ],
  }),
});

function Index() {
  return (
    <CartProvider>
      <div style={{ backgroundColor: "#FDFAF6" }}>
        <AnnouncementBar />
        <Navbar />
        <StickyCountdownBar />
        <main style={{ paddingTop: "104px" }}>
          <HeroSection />
          <ProductGrid />
          <SocialProof />
        </main>
        <Footer />
        <CartDrawer />
        <ScrollToTop />
        <FomoAlert />
      </div>
    </CartProvider>
  );
}
