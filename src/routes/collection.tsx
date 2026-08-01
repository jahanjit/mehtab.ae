import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Reveal } from "../components/reveal";
import { products, categories } from "../lib/products";
import pistachios from "../assets/pistachios-akbari.jpg";
import { SITE_URL, absoluteUrl } from "../lib/site";

export const Route = createFileRoute("/collection")({
  head: () => {
    const title = "Collection — Premium Nuts, Dried Fruits & Spices | Al Mehtab";
    const description =
      "Browse Al Mehtab's Dubai collection: inshell and kernel pistachio, almond, cashew, saffron, Medjool dates, figs, prunes, raisins, apricots, cardamom, cumin, cloves and cinnamon.";
    const image = absoluteUrl(pistachios);
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:url", content: `${SITE_URL}/collection` },
        { property: "og:image", content: image },
        { name: "twitter:image", content: image },
      ],
      links: [{ rel: "canonical", href: `${SITE_URL}/collection` }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "The Al Mehtab Collection",
            description,
            url: `${SITE_URL}/collection`,
            numberOfItems: products.length,
            itemListElement: products.map((p, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: p.name,
              url: `${SITE_URL}/product/${p.slug}`,
            })),
          }),
        },
      ],
    };
  },
  component: CollectionPage,
});

const items = products;

function CollectionPage() {
  const [active, setActive] = useState("All");
  const [scrollY, setScrollY] = useState(0);
  const filtered = active === "All" ? items : items.filter((i) => i.cat === active);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const cat = params.get("cat");
    if (cat && categories.includes(cat)) setActive(cat);
    const hash = window.location.hash.replace("#", "");
    if (hash) {
      // wait for filter to apply and grid to render
      setTimeout(() => {
        const el = document.getElementById(`product-${hash}`);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 150);
    }
  }, []);

  const heroProgress = Math.min(scrollY / 600, 1);

  return (
    <>
      {/* Hero */}
      <section
        className="pt-40 md:pt-48 pb-12 px-6 md:px-12 max-w-7xl mx-auto will-change-transform"
        style={{
          transform: `translateY(${scrollY * -0.35}px)`,
          opacity: 1 - heroProgress * 0.9,
        }}
      >
        
        <h1 className="font-serif text-[clamp(3rem,8vw,7rem)] leading-[0.95] max-w-5xl">
          <em className="italic">The</em> Collection.
        </h1>
        <p className="mt-10 max-w-2xl text-lg text-ink/80 leading-relaxed">
          Each item: single-origin, single-harvest. Dated, numbered, and inspected before despatch.
        </p>
      </section>

      {/* Filters */}
      <section className="sticky top-[calc(var(--site-nav-height)-1px)] z-40 -mt-px border-b border-border bg-cream/95 backdrop-blur transition-[top,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]">
        <div className="px-6 md:px-12 max-w-7xl mx-auto py-6">
          <div className="flex flex-wrap gap-x-8 gap-y-3">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setActive(c)}
                className={`label-tracked transition-colors ${active === c ? "text-saffron" : "text-ink/60 hover:text-ink"}`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="px-6 md:px-12 py-16 md:py-24 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-16">
          {filtered.map((p, i) => (
            <Reveal key={p.n} delay={(i % 3) * 100} as="article" className="group" id={`product-${p.n}`}>
              <Link to="/product/$slug" params={{ slug: p.slug }} className="block">
              <div className="aspect-[4/5] overflow-hidden bg-muted">
                <img
                  src={p.img}
                  alt={p.name}
                  width={1024}
                  height={1280}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="mt-5 flex justify-end items-start">
                <p className="label-tracked text-saffron">{p.cat}</p>
              </div>
              <h2 className="font-serif text-2xl md:text-3xl mt-2">{p.name}</h2>
              <p className="text-sm text-muted-foreground mt-1">{p.meta}</p>
              </Link>
            </Reveal>

          ))}
        </div>

        {filtered.length === 0 && (
          <p className="text-center text-muted-foreground py-20 font-serif italic text-xl">No items in this category for the current volume.</p>
        )}
      </section>

      {/* Inquiry */}
      <section className="border-t border-border">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-24 md:py-32 text-center">
          <Reveal>
            <p className="label-tracked text-muted-foreground">Trade & Concierge Inquiries</p>
            <h2 className="font-serif text-4xl md:text-6xl mt-6 max-w-3xl mx-auto">
              Available by lot, by case, by container.
            </h2>
            <p className="mt-6 max-w-xl mx-auto text-ink/75">
              All listings represent active volumes. Specifications, certifications and current pricing on request.
            </p>
            <a href="mailto:info@almehtab.ae" className="font-serif italic text-2xl md:text-3xl text-saffron mt-10 inline-block hover:text-ink transition-colors">
              info@almehtab.ae
            </a>
          </Reveal>
        </div>

      </section>
    </>
  );
}
