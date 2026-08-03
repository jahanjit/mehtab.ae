import { createFileRoute, Link } from "@tanstack/react-router";
import { Reveal } from "../components/reveal";
import archival from "../assets/archival-market.jpg";
import hands from "../assets/heritage-hands.jpg";
import ssjPortrait from "../assets/ssj-portrait.png.asset.json";
import { SITE_URL, absoluteUrl } from "../lib/site";

export const Route = createFileRoute("/heritage")({
  head: () => {
    const title = "Heritage — Kochar Family Trading House in Dubai Since 1927";
    const description =
      "Five generations of the Kochar family. Founded in 1854 and rooted in Deira, Dubai since 1927, Al Mehtab has spent a century sourcing the world's finest nuts, dried fruits and spices.";
    const image = absoluteUrl(archival);
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:url", content: `${SITE_URL}/heritage` },
        { property: "og:type", content: "article" },
        { property: "og:image", content: image },
        { name: "twitter:image", content: image },
      ],
      links: [{ rel: "canonical", href: `${SITE_URL}/heritage` }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "AboutPage",
            name: title,
            description,
            url: `${SITE_URL}/heritage`,
            primaryImageOfPage: image,
            about: {
              "@type": "Organization",
              name: "Al Mehtab Trading",
              foundingDate: "1927",
              founder: { "@type": "Person", name: "Sardar Mehtab Singh Kochar" },
              address: { "@type": "PostalAddress", addressLocality: "Dubai", addressCountry: "AE" },
              url: `${SITE_URL}/`,
            },
          }),
        },
      ],
    };
  },
  component: HeritagePage,
});

const timeline = [
  { year: "1854", title: "The Kochar Lineage", text: "The Kochar family begins its tradition of trading craft, the foundation upon which Al Mehtab is built." },
  { year: "1927", title: "Move to Dubai", text: "Sardar Mehtab Singh Kochar's adventurous spirit lands in the Middle East. He establishes his trading house in Deira, earning respect across the region." },
  { year: "1956", title: "Third Generation", text: "Jagjit Singh Kochar inherits his father's standard and expands the house's reach across Asia, Africa, South America and Europe. " },
  { year: "2002", title: "Fourth Generation", text: "Gurjit Singh Kochar leads with the same principles, partnerships built on trust and an unyielding commitment to quality." },
  { year: "Today", title: "Fifth Generation", text: "Jahanjit Singh Kochar and Baranjit Singh Kochar carry the legacy forward, blending timeless stewardship with a modern vision for the house." },
];

const values = [
  { mark: "Community", text: "Supporting the farming villages, harvesters and cooperatives we have worked with for decades." },
  { mark: "Sustainability", text: "Sun-curing, hand-sorting, minimal-intervention practices that honour the land and the harvest." },
  { mark: "The Customer", text: "Every relationship, from a single chef to a global trade partner, placed at the centre of the house." },
  { mark: "Refinement", text: "An obsession with continuous improvement; never the easy yield, always the better one." },
  { mark: "Provenance", text: "Innovation in sourcing and traceability, so each item carries the story of its origin." },
];

function HeritagePage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-40 md:pt-48 pb-20 md:pb-32 px-6 md:px-12 max-w-7xl mx-auto">
        <p className="label-tracked text-saffron mb-8">Heritage · Est. 1927</p>
        <h1 className="font-serif text-[clamp(3rem,8vw,7rem)] leading-[0.95] max-w-5xl">
          A lineage of <em className="italic">five generations</em>, written in nuts and spices.
        </h1>
        <p className="mt-12 max-w-2xl text-lg text-ink/80 leading-relaxed">
          From a single trading post in Deira to a house known across continents, Al Mehtab has spent a century refining a single discipline: bringing the world's most exceptional harvests to those who recognise them.
        </p>
      </section>

      {/* Archival image */}
      <section className="px-6 md:px-12 max-w-7xl mx-auto">
        <Reveal>
          <div className="aspect-[16/9] overflow-hidden">
            <img
              src={archival}
              alt="Archival photograph of an old spice market in Deira, Dubai, c. 1927"
              width={1600}
              height={1200}
              className="w-full h-full object-cover"
            />
          </div>
          <p className="label-tracked text-muted-foreground mt-4">ARCHIVAL FRAGMENT · DEIRA, C. 1942</p>
        </Reveal>
      </section>

      {/* Founding Story */}
      <section className="px-6 md:px-12 py-24 md:py-32 max-w-7xl mx-auto grid md:grid-cols-12 gap-12">
        <Reveal className="md:col-span-4">
          <p className="label-tracked text-muted-foreground">The Founding</p>
          <div className="mt-10 overflow-hidden">
            <img
              src={ssjPortrait.url}
              alt="Illustrated portrait of Sardar Mehtab Singh Kochar, founder of Al Mehtab"
              width={1000}
              height={1000}
              loading="lazy"
              className="w-full h-auto object-contain mix-blend-multiply"
            />
            <p className="label-tracked text-muted-foreground mt-4">Sardar Mehtab Singh Kochar · Founder</p>
          </div>
        </Reveal>
        <Reveal delay={150} className="md:col-span-8 space-y-6 text-lg leading-relaxed text-ink/85">
          <p>
            The story begins in 1854 with the Kochar family, a name long associated with the trade of fine goods. In 1927, Sardar Mehtab Singh Kochar carried that lineage into the Middle East. His vision, paired with an adventurous spirit and a merchant's intuition, would shape an enduring presence in Dubai.
          </p>
          <p>
            From a modest post in the bustling lanes of Old Deira, Sardar Mehtab Singh built a reputation upon a simple promise: sell only what you would proudly carry home. That promise crossed seas with him.
          </p>
          <p>
            His son, <em className="italic">Jagjit Singh Kochar</em>, and his grandson, <em className="italic">Gurjit Singh Kochar</em>, have since carried the house forward, deepening partnerships across continents, planting roots in new markets, never compromising the standard their patriarch set.
          </p>
        </Reveal>
      </section>

      {/* Timeline */}
      <section className="border-y border-border">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-24">
          <Reveal>
            <p className="label-tracked text-saffron mb-12">Through the Generations</p>
          </Reveal>
          <div className="space-y-12">
            {timeline.map((t, i) => (
              <Reveal key={t.year} delay={i * 100} className="grid md:grid-cols-12 gap-6 md:gap-12 border-t border-border pt-10">
                <p className="md:col-span-2 font-serif text-4xl md:text-5xl text-saffron">{t.year}</p>
                <div className="md:col-span-10">
                  <h3 className="font-serif text-2xl md:text-3xl">{t.title}</h3>
                  <p className="mt-3 text-ink/75 leading-relaxed max-w-3xl">{t.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>


      {/* Hands image */}
      <section className="px-6 md:px-12 py-24 md:py-32 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <Reveal>
            <p className="label-tracked text-saffron mb-6">The Values We Inherited</p>
            <h2 className="font-serif text-4xl md:text-5xl leading-tight">
              A house is only as strong as the principles it refuses to sell.
            </h2>
          </Reveal>
          <Reveal delay={150}>
            <div className="aspect-[4/3] overflow-hidden">
              <img
                src={hands}
                alt="Hands sorting through saffron strands"
                width={1600}
                height={1200}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </Reveal>
        </div>
        <div className="mt-20 grid md:grid-cols-2 gap-x-12 gap-y-10">
          {values.map((v, i) => (
            <Reveal key={v.mark} delay={i * 90} className="flex gap-6 border-t border-border pt-8">
              <span className="label-tracked text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <p className="font-serif text-2xl italic">— {v.mark}</p>
                <p className="mt-3 text-ink/75 leading-relaxed">{v.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-ink text-cream">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-24 md:py-32 text-center">
          <Reveal>
            <p className="label-tracked text-saffron">A Hundred Harvests On</p>
            <h2 className="font-serif text-4xl md:text-6xl mt-6 max-w-3xl mx-auto">
              The same standard. The same hand.
            </h2>
            <Link to="/collection" className="mt-12 inline-block label-tracked border-b border-cream pb-1 hover:text-saffron hover:border-saffron transition-colors">
              See the Collection →
            </Link>
          </Reveal>
        </div>
      </section>

    </>
  );
}
