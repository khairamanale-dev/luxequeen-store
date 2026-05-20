import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export function ScrollToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 400);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!show) return null;
  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Scroll to top"
      className="fixed bottom-8 right-8 z-[90] w-12 h-12 rounded-full text-white shadow-lg flex items-center justify-center transition-transform hover:scale-110"
      style={{ background: "linear-gradient(to right, #C9A84C, #B76E79)" }}
    >
      <ArrowUp size={20} />
    </button>
  );
}
