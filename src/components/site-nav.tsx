import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import logoAsset from "@/assets/ssj-logo.png.asset.json";

export function SiteNav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    const syncHeaderHeight = () => {
      document.documentElement.style.setProperty("--site-nav-height", `${header.getBoundingClientRect().height}px`);
    };

    syncHeaderHeight();
    const observer = new ResizeObserver(syncHeaderHeight);
    observer.observe(header);
    window.addEventListener("resize", syncHeaderHeight);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", syncHeaderHeight);
    };
  }, []);

  const showBar = scrolled || isHome;

  return (
    <header
      ref={headerRef}
      className="fixed top-0 left-0 right-0 z-50"
    >
      <div
        className={`mx-auto flex items-center justify-between px-6 md:px-12 transition-[padding,background-color,box-shadow,border-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          scrolled ? "py-3 shadow-[0_1px_12px_rgb(0_0_0_/_0.06)]" : "py-6"
        } ${
          showBar ? "bg-cream/90 backdrop-blur-sm border-b border-ink/10" : "border-b border-transparent"
        }`}
      >
        <nav className="hidden md:flex items-center gap-8 label-tracked text-ink font-semibold">
          <Link to="/collection" className="hover:text-saffron transition-colors" activeProps={{ className: "text-saffron" }}>
            Collection
          </Link>
          <Link to="/heritage" className="hover:text-saffron transition-colors" activeProps={{ className: "text-saffron" }}>
            Heritage
          </Link>
        </nav>

        <button
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="md:hidden flex flex-col gap-[5px] p-2 -ml-2 text-ink"
        >
          <span className={`block h-px w-5 bg-ink transition-transform ${open ? "translate-y-[6px] rotate-45" : ""}`} />
          <span className={`block h-px w-5 bg-ink transition-opacity ${open ? "opacity-0" : ""}`} />
          <span className={`block h-px w-5 bg-ink transition-transform ${open ? "-translate-y-[6px] -rotate-45" : ""}`} />
        </button>

        <Link to="/" className="absolute left-1/2 -translate-x-1/2" aria-label="SSJ — Home">
          <img
            src={logoAsset.url}
            alt="SSJ — Since 1927"
            className={`w-auto transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              scrolled ? "h-10 md:h-11" : "h-14 md:h-16"
            }`}
          />
        </Link>
        <div className="flex items-center gap-6 label-tracked text-ink font-semibold">
          <span>Est. 1927</span>
          <Link to="/contact" className="hidden md:inline hover:text-saffron transition-colors" activeProps={{ className: "text-saffron" }}>
            Contact
          </Link>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden bg-cream/95 backdrop-blur border-t border-ink/10 transition-[max-height] duration-300 ease-out ${
          open ? "max-h-96" : "max-h-0"
        }`}
      >
        <nav className="flex flex-col label-tracked text-ink/80 px-6 py-4 gap-4">
          <Link to="/" onClick={() => setOpen(false)} className="hover:text-saffron" activeProps={{ className: "text-saffron" }} activeOptions={{ exact: true }}>
            Home
          </Link>
          <Link to="/collection" onClick={() => setOpen(false)} className="hover:text-saffron" activeProps={{ className: "text-saffron" }}>
            Collection
          </Link>
          <Link to="/heritage" onClick={() => setOpen(false)} className="hover:text-saffron" activeProps={{ className: "text-saffron" }}>
            Heritage
          </Link>
          <Link to="/contact" onClick={() => setOpen(false)} className="hover:text-saffron" activeProps={{ className: "text-saffron" }}>
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
}
