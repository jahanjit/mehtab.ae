import { memo } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Reveal } from "../components/reveal";
import { getProduct, products, type Product } from "../lib/products";
import { WORLD_PATH } from "../lib/world-map-path";
import { SITE_URL, absoluteUrl } from "../lib/site";


export const Route = createFileRoute("/product/$slug")({
  loader: ({ params }) => {
    const product = getProduct(params.slug);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ params, loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Unavailable — Al Mehtab" }, { name: "robots", content: "noindex" }] };
    }
    const p = loaderData.product;
    const title = `${p.name} — ${p.cat} from ${p.origin} | Al Mehtab Dubai`;
    const description = `${p.name} sourced from ${p.origin}. ${p.note} Supplied worldwide by Al Mehtab, a Dubai trading house since 1927.`;
    const url = `${SITE_URL}/product/${params.slug}`;
    const image = absoluteUrl(p.img);
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "product" },
        { property: "og:url", content: url },
        { property: "og:image", content: image },
        { name: "twitter:image", content: image },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            name: p.name,
            description,
            image,
            url,
            category: p.cat,
            countryOfOrigin: p.origin,
            brand: { "@type": "Brand", name: "Al Mehtab" },
          }),
        },
      ],
    };
  },
  component: ProductPage,
  errorComponent: ProductError,
  notFoundComponent: ProductNotFound,
});

const MONTHS = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];

// zoomed window around the origin, clamped to the world bounds
const MAP_W = 44;
const MAP_H = MAP_W / 2;
// The coastline data only spans y 1.77–48.78 of the 100 x 50 plane (the poles are
// not drawn), so keep the viewport inside that band — otherwise a blank, uncoloured
// strip of "ocean" appears above the arctic edge on northern origins.
const MAP_TOP = 6.5;
const MAP_BOTTOM = 48.7;


// Static graticule, built once at module load instead of on every render.
const GRID = (
  <g>
    {Array.from({ length: 21 }, (_, i) => (
      <line key={`h${i}`} x1="0" x2="100" y1={i * 2.5} y2={i * 2.5} stroke="currentColor" strokeWidth="0.06" opacity="0.15" />
    ))}
    {Array.from({ length: 41 }, (_, i) => (
      <line key={`v${i}`} y1="0" y2="50" x1={i * 2.5} x2={i * 2.5} stroke="currentColor" strokeWidth="0.06" opacity="0.15" />
    ))}
  </g>
);

// Landmass path is identical on every product page — render it once and reuse.
const LANDMASS = (
  <path
    d={WORLD_PATH}
    className="fill-ink stroke-ink"
    fillOpacity="0.12"
    strokeWidth="0.08"
    strokeOpacity="0.5"
    strokeLinejoin="round"
  />
);

// Cache the computed viewport per coordinate pair so repeat visits skip the math.
const viewCache = new Map<string, { x: number; y: number; vx: number; vy: number }>();

function getMapView(lat: number, lon: number) {
  const key = `${lat},${lon}`;
  const hit = viewCache.get(key);
  if (hit) return hit;
  // equirectangular placement inside a 100 x 50 world plane
  const x = (lon + 180) / 3.6;
  const y = (90 - lat) / 3.6;
  const vx = Math.min(Math.max(x - MAP_W / 2, 0), 100 - MAP_W);
  const vy = Math.min(Math.max(y - MAP_H / 2, MAP_TOP), MAP_BOTTOM - MAP_H);
  const view = { x, y, vx, vy };
  viewCache.set(key, view);
  return view;
}

const OriginMap = memo(function OriginMap({ lat, lon, label }: { lat: number; lon: number; label: string }) {
  const { x, y, vx, vy } = getMapView(lat, lon);

  return (
    <svg
      viewBox={`${vx} ${vy} ${MAP_W} ${MAP_H}`}
      // Safari does not derive an intrinsic ratio from viewBox alone, so the
      // map collapsed to zero height there. Explicit width/height + aspect-ratio fixes it.
      width={MAP_W}
      height={MAP_H}
      preserveAspectRatio="xMidYMid meet"
      style={{ aspectRatio: "2 / 1" }}
      className="block w-full h-auto text-ink"
      role="img"
      aria-label={`Origin map: ${label}`}
    >
      <rect x={vx} y={vy} width={MAP_W} height={MAP_H} className="fill-muted" opacity="0.5" />
      {GRID}
      {LANDMASS}
      <line x1={x} x2={x} y1="0" y2="50" className="stroke-saffron" strokeWidth="0.1" opacity="0.6" strokeDasharray="0.6 0.6" />
      <line x1="0" x2="100" y1={y} y2={y} className="stroke-saffron" strokeWidth="0.1" opacity="0.6" strokeDasharray="0.6 0.6" />
      <circle cx={x} cy={y} r="1.6" className="fill-saffron" opacity="0.2" />
      <circle cx={x} cy={y} r="0.5" className="fill-saffron" />
    </svg>
  );
});



function ProductPage() {
  const { product: p } = Route.useLoaderData() as { product: Product };
  const related = products.filter((r) => r.cat === p.cat && r.slug !== p.slug).slice(0, 3);

  return (
    <>
      <section className="pt-32 md:pt-40 px-6 md:px-12 max-w-7xl mx-auto">
        <Link
          to="/collection"
          search={{ cat: p.cat }}
          className="label-tracked text-muted-foreground hover:text-saffron transition-colors"
        >
          ← {p.cat}
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 mt-8 items-start">
          <Reveal className="overflow-hidden bg-muted">
            <img
              src={p.img}
              alt={p.name}
              width={1024}
              height={1280}
              className="w-full h-full object-cover aspect-[4/5]"
            />
          </Reveal>

          <Reveal delay={100} className="lg:pt-6">
            <p className="label-tracked text-saffron">{p.meta}</p>
            <h1 className="font-serif text-[clamp(2.5rem,6vw,4.5rem)] leading-[1.02] mt-4">{p.name}</h1>
            <p className="mt-6 text-lg text-ink/80 leading-relaxed max-w-xl">{p.note}</p>

            <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-border pt-8">
              {p.highlights.map((h) => (
                <div key={h.label}>
                  <dt className="label-tracked text-muted-foreground">{h.label}</dt>
                  <dd className="font-serif text-xl mt-2">{h.value}</dd>
                </div>
              ))}
            </dl>

            <a
              href={`mailto:info@almehtab.ae?subject=${encodeURIComponent(`Enquiry — ${p.name}`)}`}
              className="label-tracked border-b border-ink pb-1 hover:text-saffron hover:border-saffron transition-colors inline-block mt-10"
            >
              Enquire about this lot
            </a>
          </Reveal>
        </div>
      </section>

      {/* Origin & farming */}
      <section className="px-6 md:px-12 max-w-7xl mx-auto mt-24 md:mt-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 border-t border-border pt-12">
          <Reveal>
            <p className="label-tracked text-muted-foreground">Origin</p>
            <h2 className="font-serif text-3xl md:text-5xl mt-4">{p.origin}</h2>
            <p className="mt-6 text-ink/75 max-w-md leading-relaxed">{p.farming}</p>
            <p className="label-tracked text-muted-foreground mt-8">
              {Math.abs(p.coords.lat).toFixed(1)}° {p.coords.lat >= 0 ? "N" : "S"} ·{" "}
              {Math.abs(p.coords.lon).toFixed(1)}° {p.coords.lon >= 0 ? "E" : "W"}
            </p>
          </Reveal>
          <Reveal delay={120} className="text-ink">
            <OriginMap lat={p.coords.lat} lon={p.coords.lon} label={p.origin} />
          </Reveal>
        </div>
      </section>

      {/* Crop data */}
      <section className={`px-6 md:px-12 max-w-7xl mx-auto mt-24 md:mt-32 ${related.length === 0 ? "pb-24 md:pb-32" : ""}`}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 border-t border-border pt-12">
          <Reveal>
            <p className="label-tracked text-muted-foreground">Harvest Calendar</p>
            <div className="mt-8 flex items-end gap-2 h-40">
              {p.harvest.map((v, i) => (
                <div key={i} className="flex-1 flex flex-col justify-end items-center h-full">
                  <div
                    className={`w-full ${v > 0 ? "bg-saffron" : "bg-border"} transition-all duration-700`}
                    style={{ height: `${Math.max(v, 2)}%`, opacity: v > 0 ? 0.35 + (v / 100) * 0.65 : 1 }}
                  />
                </div>
              ))}
            </div>
            <div className="flex gap-2 mt-3">
              {MONTHS.map((m, i) => (
                <span key={i} className="flex-1 text-center label-tracked text-muted-foreground">{m}</span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={120}>
            <p className="label-tracked text-muted-foreground">Lot Profile</p>
            <div className="mt-8 space-y-7">
              {p.profile.map((a) => (
                <div key={a.label}>
                  <div className="flex justify-between items-baseline">
                    <span className="font-serif text-xl">{a.label}</span>
                    <span className="label-tracked text-saffron">{a.value}</span>
                  </div>
                  <div className="mt-3 h-px w-full bg-border relative">
                    <div className="absolute left-0 top-0 h-px bg-saffron" style={{ width: `${a.value}%` }} />
                    <div
                      className="absolute -top-[3px] h-[7px] w-[7px] rounded-full bg-saffron"
                      style={{ left: `calc(${a.value}% - 3px)` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="px-6 md:px-12 max-w-7xl mx-auto mt-24 md:mt-32 pb-24 md:pb-32">
          <div className="border-t border-border pt-12">
            <p className="label-tracked text-muted-foreground">More in {p.cat}</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-6 gap-y-12 mt-10">
              {related.map((r, i) => (
                <Reveal key={r.slug} delay={i * 100}>
                  <Link to="/product/$slug" params={{ slug: r.slug }} className="group block">
                    <div className="aspect-[4/5] overflow-hidden bg-muted">
                      <img
                        src={r.img}
                        alt={r.name}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <h3 className="font-serif text-2xl mt-4">{r.name}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{r.meta}</p>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

function ProductNotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-6 text-center">
      <div>
        <h1 className="font-serif text-4xl">This item is not in the current volume.</h1>
        <Link to="/collection" className="label-tracked border-b border-ink pb-1 hover:text-saffron hover:border-saffron transition-colors mt-8 inline-block">
          Back to the Collection
        </Link>
      </div>
    </div>
  );
}

function ProductError() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-6 text-center">
      <div>
        <h1 className="font-serif text-4xl">This page didn't load.</h1>
        <Link to="/collection" className="label-tracked border-b border-ink pb-1 hover:text-saffron hover:border-saffron transition-colors mt-8 inline-block">
          Back to the Collection
        </Link>
      </div>
    </div>
  );
}
