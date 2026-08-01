import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="border-t border-border mt-32">
      <div className="mx-auto max-w-7xl px-6 md:px-12 py-16 grid gap-12 md:grid-cols-3">
        <div>
          <p className="font-serif italic text-2xl text-ink">Al Mehtab Trading</p>
          <p className="mt-4 text-sm text-muted-foreground max-w-xs">
            Purveyors of nuts, dried fruits and spices. Sourced from origin, cured in Dubai since 1927.
          </p>
          <p className="mt-4 label-tracked text-muted-foreground">Est. 1927</p>
        </div>
        <div>
          <p className="label-tracked text-muted-foreground">Navigate</p>
          <ul className="mt-4 space-y-2 font-serif text-lg">
            <li><Link to="/" className="hover:text-saffron transition-colors">Home</Link></li>
            <li><Link to="/heritage" className="hover:text-saffron transition-colors">Heritage</Link></li>
            <li><Link to="/collection" className="hover:text-saffron transition-colors">Collection</Link></li>
            <li><Link to="/contact" className="hover:text-saffron transition-colors">Contact</Link></li>
          </ul>
        </div>
        <div>
          <p className="label-tracked text-muted-foreground">Concierge</p>
          <a href="mailto:info@almehtab.ae" className="mt-4 block font-serif text-lg hover:text-saffron transition-colors">
            info@almehtab.ae
          </a>
          <p className="mt-2 text-sm text-muted-foreground">Dubai · United Arab Emirates</p>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto max-w-7xl px-6 md:px-12 py-6 flex justify-between text-xs text-muted-foreground">
          <span>© {new Date().getFullYear()} Al Mehtab Group</span>
        </div>
      </div>
    </footer>
  );
}
