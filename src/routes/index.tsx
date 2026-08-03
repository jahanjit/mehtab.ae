import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Reveal } from "../components/reveal";
import { AnimatedNumber } from "../components/animated-number";
import pistachios from "../assets/pistachios-akbari.jpg";
import figs from "../assets/figs-dried.jpg";
import almonds from "../assets/almonds-mamra.jpg";
import saffron from "../assets/saffron-sargol.jpg";
import { SITE_URL, absoluteUrl } from "../lib/site";

const heroImage = "/assets/homepage-hero.jpg";
const archivalMarket = "/assets/old-deira-souq-1927.jpg";
const brandLogo = "/assets/ssj-logo.png";

export const Route = createFileRoute("/")({
  head: () => {
    const title = "Al Mehtab — Nuts, Dried Fruits & Spices Supplier in Dubai";
    const description =
      "Al Mehtab is a Dubai trading house established in 1927, supplying single-origin pistachios, almonds, cashews, saffron, dates, figs and spices to trade partners worldwide.";
    const image = absoluteUrl(heroImage);
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:url", content: `${SITE_URL}/` },
        { property: "og:image", content: image },
        { name: "twitter:image", content: image },
      ],
      links: [{ rel: "canonical", href: `${SITE_URL}/` }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "Al Mehtab Trading",
            url: `${SITE_URL}/`,
            logo: absoluteUrl(brandLogo),
            foundingDate: "1927",
            description,
            address: {
              "@type": "PostalAddress",
              streetAddress: "Bay Square",
              addressLocality: "Dubai",
              addressCountry: "AE",
            },
            email: "info@almehtab.ae",
            contactPoint: [
              { "@type": "ContactPoint", contactType: "sales", email: "trade@almehtab.ae", areaServed: "Worldwide" },
              { "@type": "ContactPoint", contactType: "customer support", email: "info@almehtab.ae", areaServed: "AE" },
            ],
          }),
        },
      ],
    };
  },
  component: HomePage,
});

const featured = [
  { n: "042", slug: "inshell-pistachio", name: "Inshell Pistachio", cat: "Nuts", meta: "​Wild Harvested / Hand Opened", origin: "Kerman, Persia", img: pistachios },
  { n: "527", slug: "dried-figs", name: "Dried Figs", cat: "Dried Fruits", meta: "Luscious Goodness / High Fiber", origin: "—", img: figs },
  { n: "117", slug: "almond", name: "Almond", cat: "Nuts", meta: "Wild Harvested / Cold Pressed", origin: "Kashmir Valley", img: almonds },
  { n: "008", slug: "saffron", name: "Saffron", cat: "Saffron", meta: "All-Red Threads / Premium Quality", origin: "Khorasan, Persia", img: saffron },
];

const stats = [
  { n: "50+", label: "Rare Varieties" },
  { n: "40+", label: "Countries Sourced" },
  { n: "200+", label: "Trade Partners" },
  { n: "100+", label: "Farm Partnerships" },
];

const houseCode = [
  { mark: "Origin", text: "Single-estate, traceable to the grove, the village, the hand." },
  { mark: "Cure", text: "Naturally-cured, hand-sorted, never machine-tumbled or chemically treated." },
  { mark: "Vintage", text: "Each harvest dated and numbered. We do not blend across seasons." },
  { mark: "Hand", text: "Final inspection before despatch." },
];

function HomePage() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const heroProgress = Math.min(scrollY / 800, 1);

  return (
    <>
      {/* Hero */}
      <section className="relative min-h-screen flex flex-col justify-end overflow-hidden">
        <div className="absolute inset-0 overflow-hidden brightness-[1.04] saturate-[1.14] contrast-[1.1]">
          <img
            src={heroImage}
            alt="Brass and ceramic bowls of dried figs, pistachios, saffron threads, almonds and cumin seeds arranged on linen"
            width={1920}
            height={1080}
            style={{ transform: `translate(-50%, calc(-50% + ${scrollY * 0.25}px)) scaleX(-1)` }}
            className="absolute top-1/2 left-1/2 h-full w-full max-w-none object-cover object-[48%_center] sm:object-[30%_center] will-change-transform"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-cream/35 via-cream/8 to-transparent sm:from-cream/25 sm:via-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-cream/85 via-cream/45 via-40% to-transparent sm:from-cream/70 sm:via-cream/18 sm:via-35%" />
        <div
          className="relative px-6 md:px-12 pb-16 md:pb-24 max-w-7xl mx-auto w-full will-change-transform"
          style={{
            transform: `translateY(${scrollY * -0.35}px)`,
            opacity: 1 - heroProgress * 0.9,
          }}
        >
          <div className="max-w-2xl">
            <div className="mb-8 inline-block">
              <p className="label-tracked text-saffron text-[0.65rem] sm:text-[0.75rem] font-semibold tracking-[0.2em] sm:tracking-[0.25em]">Sourced from Origin ·<br className="sm:hidden" /> Delivered with Trust</p>
              <span className="mt-3 block h-px w-full bg-saffron/50" />
            </div>

            <h1 className="font-serif text-[clamp(3rem,8vw,7rem)] leading-[0.95] text-ink">
              Purveyors of<br /><em className="italic">the Rarity.</em>
            </h1>
            <p className="mt-8 text-base md:text-lg text-ink/80 leading-relaxed max-w-lg">
              A century-long lineage of sourcing the world's most exceptional nuts, dried fruits and spices. Hand-selected from origin and masterfully cured.
            </p>
            <Link to="/collection" className="mt-8 inline-block label-tracked border-b border-ink pb-1 hover:text-saffron hover:border-saffron transition-colors">
              View the Collection →
            </Link>
          </div>
        </div>
      </section>


      {/* Centennial Tribute */}
      <section className="bg-ink text-cream">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-24 md:py-32">
          <Reveal className="text-center max-w-4xl mx-auto">
            <p className="label-tracked text-saffron mb-6">A Century of Trust</p>
            <h2 className="font-serif text-4xl md:text-6xl leading-tight">
              Celebrating <span className="text-gold">100 years</span> of unmatched quality, quiet excellence, and the privilege of your trust.
            </h2>
            <p className="mt-8 text-cream/75 leading-relaxed text-base md:text-lg max-w-2xl mx-auto">
              From a single souk stall to a house sought by discerning tables across the world, our journey has been measured not in decades, but in the quality of every harvest entrusted to us.
            </p>
          </Reveal>
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <Reveal delay={100}>
              <AnimatedNumber value="100" className="font-serif text-4xl md:text-5xl text-saffron" delay={100} />
              <p className="label-tracked text-cream/60 mt-2">Years of Trust</p>
            </Reveal>
            <Reveal delay={200}>
              <AnimatedNumber value="5" className="font-serif text-4xl md:text-5xl text-saffron" delay={200} />
              <p className="label-tracked text-cream/60 mt-2">Generations</p>
            </Reveal>
            <Reveal delay={300}>
              <AnimatedNumber value="∞" className="font-serif text-4xl md:text-5xl text-saffron" />
              <p className="label-tracked text-cream/60 mt-2">Devotion to Quality</p>
            </Reveal>
            <Reveal delay={400}>
              <AnimatedNumber value="1927" className="font-serif text-4xl md:text-5xl text-saffron" delay={400} />
              <p className="label-tracked text-cream/60 mt-2">From Old Dubai</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Seasonal Edit */}
      <section className="px-6 md:px-12 py-24 md:py-32 max-w-7xl mx-auto">
        <Reveal className="flex justify-between items-baseline mb-16">
          <div>
            <h2 className="font-serif text-3xl md:text-5xl text-ink">The Collection</h2>
          </div>
          <Link to="/collection" className="hidden md:inline label-tracked border-b border-ink pb-1 hover:text-saffron hover:border-saffron transition-colors">
            All Items →
          </Link>
        </Reveal>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-14">
          {featured.map((p, i) => (
            <Reveal key={p.n} delay={i * 90}>
              <Link to="/product/$slug" params={{ slug: p.slug }} className="group block">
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
                <h3 className="font-serif text-2xl mt-5">{p.name}</h3>
                <p className="text-sm text-muted-foreground mt-1">{p.meta}</p>

              </Link>
            </Reveal>
          ))}
        </div>
      </section>


      {/* Stats */}
      <section className="border-y border-border">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 grid grid-cols-2 md:grid-cols-4 gap-y-10">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 120}>
              <AnimatedNumber value={s.n} className="font-serif text-5xl md:text-6xl text-ink" delay={i * 120} />
              <p className="label-tracked text-muted-foreground mt-2">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </section>


      {/* Heritage Teaser */}
      <section className="px-6 md:px-12 py-24 md:py-32 max-w-7xl mx-auto grid md:grid-cols-2 gap-12 md:gap-20 items-center">
        <Reveal className="order-2 md:order-1">
          <div className="aspect-[4/5] overflow-hidden">
            <img
              src={archivalMarket}
              alt="Archival photograph of traders weighing dates and nuts at an old souq in Deira, Dubai, c. 1927"
              width={1134}
              height={1417}
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
          <p className="label-tracked text-muted-foreground mt-4">Archival Fragment · Deira, c. 1927</p>
        </Reveal>
        <Reveal delay={150} className="order-1 md:order-2">
          <p className="label-tracked text-saffron mb-6">Generational Craft</p>
          <h2 className="font-serif text-4xl md:text-6xl leading-tight">
            Preserving the essence of Old Dubai through the global pursuit of perfection.
          </h2>
          <p className="mt-8 text-base md:text-lg text-ink/80 leading-relaxed max-w-lg">
            Founded by the Kochar family in 1927, Al Mehtab has served as the custodian of spice heritage, blending traditional methods with a modern eye for absolute quality across four generations.
          </p>
          <Link to="/heritage" className="mt-10 inline-block label-tracked border-b border-ink pb-1 hover:text-saffron hover:border-saffron transition-colors">
            Read the Heritage →
          </Link>
        </Reveal>
      </section>


      {/* House Code */}
      <section className="bg-ink text-cream">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-24 md:py-32">
          <Reveal>
            <p className="label-tracked text-saffron mb-6">The House Code</p>
            <h2 className="font-serif text-4xl md:text-6xl max-w-3xl">
              Four marks of every harvest we accept.
            </h2>
          </Reveal>
          <div className="mt-16 grid md:grid-cols-2 gap-x-12 gap-y-12">
            {houseCode.map((c, i) => (
              <Reveal key={c.mark} delay={i * 120} className="flex gap-6 border-t border-cream/20 pt-8">
                <span className="label-tracked text-cream/50">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <p className="font-serif text-3xl italic">— {c.mark}</p>
                  <p className="mt-3 text-cream/75 leading-relaxed">{c.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Inquiries */}
      <section className="px-6 md:px-12 py-24 md:py-32 max-w-7xl mx-auto text-center">
        <Reveal>
          <p className="label-tracked text-muted-foreground">Inquiries</p>
          <h2 className="font-serif text-4xl md:text-6xl mt-6 max-w-3xl mx-auto">
            For traders, ateliers, and houses that share our standard.
          </h2>
          <a href="mailto:info@almehtab.ae" className="font-serif italic text-2xl md:text-3xl text-saffron mt-10 inline-block hover:text-ink transition-colors">
            info@almehtab.ae
          </a>
          <p className="mt-8 label-tracked text-muted-foreground">DUBAI · UNITED ARAB EMIRATES</p>
        </Reveal>
      </section>

    </>
  );
}
