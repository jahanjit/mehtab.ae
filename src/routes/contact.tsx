import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "../components/reveal";
import { SITE_URL } from "../lib/site";

export const Route = createFileRoute("/contact")({
  head: () => {
    const title = "Contact — Nuts, Dried Fruits & Spices Trader in Dubai | Al Mehtab";
    const description =
      "Contact Al Mehtab in Bay Square, Dubai. Email info@almehtab.ae or trade@almehtab.ae. Open Mon–Fri 09:00–17:00, Sat 09:00–13:00.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:url", content: `${SITE_URL}/contact` },
      ],
      links: [{ rel: "canonical", href: `${SITE_URL}/contact` }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            name: "Al Mehtab Trading",
            description,
            url: `${SITE_URL}/contact`,
            email: "info@almehtab.ae",
            address: {
              "@type": "PostalAddress",
              streetAddress: "Bay Square",
              addressLocality: "Dubai",
              addressCountry: "AE",
            },
            areaServed: "Worldwide",
            openingHoursSpecification: [
              {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                opens: "09:00",
                closes: "17:00",
              },
              {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: ["Saturday"],
                opens: "09:00",
                closes: "13:00",
              },
            ],
          }),
        },
      ],
    };
  },
  component: ContactPage,
});

const channels = [
  {
    label: "Concierge",
    value: "info@almehtab.ae",
    href: "mailto:info@almehtab.ae",
    note: "For bespoke enquiries.",
  },
  {
    label: "Trade & Wholesale",
    value: "trade@almehtab.ae",
    href: "mailto:trade@almehtab.ae",
    note: "Distributors and export partnerships.",
  },
  {
    label: "Telephone",
    value: "+971 4 226 2281",
    href: "tel:+97142262281",
    note: "Monday — Friday · 09:00 – 17:00 GST",
  },
  {
    label: "WhatsApp",
    value: "+971 55 221 3228",
    href: "https://wa.me/971552213228",
    note: "For swift correspondence across time zones.",
  },
];

const hours = [
  { day: "Monday — Friday", time: "09:00 — 17:00" },
  { day: "Saturday", time: "09:00 — 13:00" },
  { day: "Sunday", time: "Closed" },
];

function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-40 md:pt-48 pb-16 md:pb-24 px-6 md:px-12 max-w-7xl mx-auto">
        <p className="label-tracked text-saffron mb-8">Correspondence</p>
        <h1 className="font-serif text-[clamp(3rem,8vw,7rem)] leading-[0.95] max-w-5xl">
          Write to <em className="italic">the house</em>.
        </h1>
        <p className="mt-12 max-w-2xl text-lg text-ink/80 leading-relaxed">
          For sourcing enquiries, private orders or trade partnerships, our concierge attends to each note personally.
        </p>
      </section>

      {/* Channels */}
      <section className="border-y border-border">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-28 grid md:grid-cols-2 gap-x-16 gap-y-12">
          {channels.map((c, i) => (
            <Reveal key={c.label} delay={i * 80} className="border-t border-border pt-8">
              <p className="label-tracked text-muted-foreground">{c.label}</p>
              <a
                href={c.href}
                className="mt-4 block font-serif text-3xl md:text-4xl hover:text-saffron transition-colors break-words"
              >
                {c.value}
              </a>
              <p className="mt-3 text-ink/70 leading-relaxed">{c.note}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Location + Hours */}
      <section className="px-6 md:px-12 py-24 md:py-32 max-w-7xl mx-auto grid md:grid-cols-12 gap-12">
        <Reveal className="md:col-span-6">
          <p className="label-tracked text-saffron mb-6">THE OFFICE</p>
          <h2 className="font-serif text-4xl md:text-5xl leading-tight">
            Bay Square, Dubai.
          </h2>
          <address className="not-italic mt-8 font-serif text-2xl text-ink/85 leading-relaxed">
            Office 501<br />
            Bay Square, Building 10<br />
            Business Bay<br />
            Dubai,&nbsp;United Arab Emirates
          </address>
          <a
            href="https://maps.app.goo.gl/WdixVjGQJVx9vMYp7"
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-block label-tracked border-b border-ink pb-1 hover:text-saffron hover:border-saffron transition-colors"
          >
            View on Map →
          </a>
        </Reveal>

        <Reveal delay={150} className="md:col-span-6">
          <p className="label-tracked text-muted-foreground mb-6">OFFICE HOURS</p>
          <ul className="divide-y divide-border border-y border-border">
            {hours.map((h) => (
              <li key={h.day} className="flex justify-between py-5 font-serif text-xl">
                <span className="text-ink/85">{h.day}</span>
                <span className="text-ink/65 italic">{h.time}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>
    </>
  );
}
