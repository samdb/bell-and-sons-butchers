import Image from "next/image";

import logo from "@/assets/logo-white.png";
import shopSummer from "@/assets/shops/bermondsey-summer.jpg";
import shopWinter from "@/assets/shops/bermondsey-winter.jpg";
import { OpenBadge } from "@/components/open-badge";
import { TodayRow, Until } from "@/components/until";
import {
  business,
  counter,
  holidayNotice,
  hoursExceptions,
  shops,
  team,
  type Shop,
  type WeekHours,
} from "@/content/site";
import { formatTime } from "@/lib/hours";

const nav = [
  { href: "#shops", label: "Our shops" },
  { href: "#counter", label: "On the counter" },
  { href: "#family", label: "The family" },
  { href: "#find-us", label: "Find us" },
];

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const SCHEMA_DAYS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

/** Collapses a week into rows such as "Mon to Sat, 8:30am to 4:30pm". */
function hoursRows(week: WeekHours) {
  const order = [1, 2, 3, 4, 5, 6, 0]; // Monday first
  const rows: { days: string; hours: string }[] = [];
  let start = 0;
  for (let i = 1; i <= order.length; i++) {
    const same =
      i < order.length &&
      JSON.stringify(week[order[i]]) === JSON.stringify(week[order[start]]);
    if (same) continue;
    const first = DAYS[order[start]];
    const last = DAYS[order[i - 1]];
    const hours = week[order[start]];
    rows.push({
      days: first === last ? first : `${first} to ${last}`,
      hours: hours ? `${formatTime(hours[0])} to ${formatTime(hours[1])}` : "Closed",
    });
    start = i;
  }
  return rows;
}

function structuredData() {
  const shop = shops.find((s) => s.status === "open" && s.hours);
  if (!shop?.hours || !shop.addressLines) return null;
  return {
    "@context": "https://schema.org",
    "@type": "Store",
    name: business.name,
    description: business.tagline,
    email: business.email,
    telephone: shop.phone,
    foundingDate: String(business.founded),
    address: {
      "@type": "PostalAddress",
      streetAddress: shop.addressLines[0],
      addressLocality: "London",
      postalCode: shop.postcode,
      addressCountry: "GB",
    },
    openingHoursSpecification: shop.hours.flatMap((hours, day) =>
      hours
        ? [
            {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: SCHEMA_DAYS[day],
              opens: hours[0],
              closes: hours[1],
            },
          ]
        : [],
    ),
    sameAs: Object.values(business.social),
  };
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-sm font-bold tracking-[0.18em] text-oxblood uppercase">
      {children}
    </p>
  );
}

function ShopCard({ shop }: { shop: Shop }) {
  const open = shop.status === "open";
  return (
    <article className="flex flex-col border border-ink/15 bg-white">
      {open ? (
        <Image
          src={shopWinter}
          alt="The Bell & Sons shop front in Bermondsey, with its green fascia and black awning"
          placeholder="blur"
          sizes="(min-width: 1024px) 560px, 100vw"
          className="aspect-[16/10] w-full object-cover object-[50%_25%]"
        />
      ) : (
        <div className="flex aspect-[16/10] w-full items-center justify-center bg-fascia">
          <p className="border border-gold px-5 py-2 font-serif text-xl text-gold-soft italic">
            Opening soon
          </p>
        </div>
      )}

      <div className="flex flex-1 flex-col gap-6 p-6 sm:p-8">
        <div>
          <h3 className="font-serif text-3xl font-bold">{shop.name}</h3>
          <p className="mt-2 text-ink/70">{shop.blurb}</p>
        </div>

        {shop.hours && (
          <OpenBadge week={shop.hours} exceptions={hoursExceptions[shop.id]} />
        )}

        <dl className="grid gap-5 sm:grid-cols-[2fr_3fr]">
          <div>
            <dt className="text-sm font-bold tracking-wider text-ink/60 uppercase">
              Address
            </dt>
            <dd className="mt-1">
              {shop.addressLines ? (
                <address className="not-italic">
                  {shop.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                  <span className="block">{shop.postcode}</span>
                </address>
              ) : (
                "To be announced"
              )}
            </dd>
          </div>

          <div>
            <dt className="text-sm font-bold tracking-wider text-ink/60 uppercase">
              {open ? "Opening times" : "Opening date"}
            </dt>
            <dd className="mt-1">
              {shop.hours
                ? hoursRows(shop.hours).map((row) => (
                    <span
                      key={row.days}
                      className="flex justify-between gap-4 whitespace-nowrap"
                    >
                      <span>{row.days}</span>
                      <span>{row.hours}</span>
                    </span>
                  ))
                : (shop.openingDate ?? "To be announced")}
            </dd>
          </div>
        </dl>

        <div className="mt-auto flex flex-wrap gap-3">
          {shop.phone && shop.phoneHref && (
            <a
              href={shop.phoneHref}
              className="bg-fascia px-5 py-3 font-bold text-paper hover:bg-fascia-deep"
            >
              Call {shop.phone}
            </a>
          )}
          {shop.mapUrl && (
            <a
              href={shop.mapUrl}
              className="border border-fascia px-5 py-3 font-bold text-fascia hover:bg-fascia hover:text-paper"
            >
              Get directions
            </a>
          )}
          {!open && (
            <a
              href={business.social.instagram}
              className="border border-fascia px-5 py-3 font-bold text-fascia hover:bg-fascia hover:text-paper"
            >
              Follow for the opening date
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Home() {
  const bermondsey = shops[0];
  const jsonLd = structuredData();

  return (
    <>
      <Until date={holidayNotice.until}>
        <a
          href="#christmas-hours"
          className="block bg-gold px-4 py-2 text-center text-sm font-bold text-ink hover:bg-gold-soft"
        >
          {holidayNotice.title} <span aria-hidden>&rarr;</span>
        </a>
      </Until>

      <header className="sticky top-0 z-20 border-b border-gold/30 bg-fascia text-paper">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-5 py-2">
          <a href="#top" className="shrink-0">
            <Image
              src={logo}
              alt="Bell & Sons of Bermondsey"
              preload
              sizes="112px"
              className="h-14 w-auto"
            />
          </a>
          <nav aria-label="Main" className="hidden gap-7 md:flex">
            {nav.map((item) => (
              <a key={item.href} href={item.href} className="hover:text-gold-soft">
                {item.label}
              </a>
            ))}
          </nav>
          {bermondsey.phoneHref && (
            <a
              href={bermondsey.phoneHref}
              className="border border-gold px-4 py-2 text-sm font-bold text-gold-soft hover:bg-gold hover:text-ink"
            >
              {bermondsey.phone}
            </a>
          )}
        </div>
      </header>

      <main id="top" className="flex-1">
        <section className="bg-fascia text-paper">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-14 lg:grid-cols-[1.15fr_0.85fr] lg:py-20">
            <div>
              <p className="text-sm font-bold tracking-[0.18em] text-gold uppercase">
                Family butchers, Bermondsey, since {business.founded}
              </p>
              <h1 className="mt-5 font-serif text-5xl leading-[1.08] font-bold text-balance sm:text-6xl">
                A modern butchers with{" "}
                <em className="font-normal text-gold-soft">classic values</em>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-paper/85">
                Free range and grass fed meat from the Bell family, on the
                market square at The Blue. Our second shop opens soon in
                Hextable.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a
                  href="#shops"
                  className="bg-gold px-6 py-3 font-bold text-ink hover:bg-gold-soft"
                >
                  Find a shop
                </a>
                <a
                  href="#counter"
                  className="border border-paper/50 px-6 py-3 font-bold hover:border-gold-soft hover:text-gold-soft"
                >
                  See what we sell
                </a>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
              <div
                className="absolute inset-0 translate-x-3 translate-y-3 border border-gold"
                aria-hidden
              />
              <Image
                src={shopSummer}
                alt="Bell & Sons of Bermondsey from the market square, with a model cow outside"
                placeholder="blur"
                preload
                sizes="(min-width: 1024px) 440px, (min-width: 640px) 384px, 90vw"
                className="relative aspect-[4/5] w-full object-cover"
              />
            </div>
          </div>
        </section>

        <section
          aria-labelledby="hextable-title"
          className="border-b border-gold/50 bg-cream"
        >
          <div className="mx-auto grid max-w-6xl gap-6 px-5 py-12 md:grid-cols-[auto_1fr] md:items-center md:gap-12">
            <div>
              <Eyebrow>New shop</Eyebrow>
              <h2 id="hextable-title" className="mt-2 font-serif text-4xl font-bold">
                Hextable is next
              </h2>
            </div>
            <p className="max-w-2xl text-lg leading-relaxed">
              The Bells have been at The Blue since {business.founded}. Now we are
              opening a second shop, in Hextable, Kent. We will post the address
              and opening date here and on{" "}
              <a
                href={business.social.instagram}
                className="font-bold text-fascia underline underline-offset-4"
              >
                Instagram
              </a>
              .
            </p>
          </div>
        </section>

        <section id="shops" aria-labelledby="shops-title" className="py-16 lg:py-20">
          <div className="mx-auto max-w-6xl px-5">
            <Eyebrow>Our shops</Eyebrow>
            <h2 id="shops-title" className="mt-2 font-serif text-4xl font-bold">
              Two shops, one family
            </h2>
            <div className="mt-10 grid gap-8 lg:grid-cols-2">
              {shops.map((shop) => (
                <ShopCard key={shop.id} shop={shop} />
              ))}
            </div>

            <Until date={holidayNotice.until}>
              <section
                id="christmas-hours"
                aria-labelledby="christmas-hours-title"
                className="mt-8 bg-cream p-6 sm:p-8"
              >
                <h3 id="christmas-hours-title" className="font-serif text-2xl font-bold">
                  {holidayNotice.title}
                </h3>
                <p className="mt-1 text-ink/70">{bermondsey.name} shop</p>
                <ul className="mt-4 gap-x-10 sm:columns-2 lg:columns-3">
                  {holidayNotice.days.map((day) => (
                    <TodayRow key={day.date} date={day.date}>
                      <span>{day.label}</span>
                      <span>{day.hours}</span>
                    </TodayRow>
                  ))}
                </ul>
              </section>
            </Until>
          </div>
        </section>

        <section
          id="counter"
          aria-labelledby="counter-title"
          className="bg-fascia-deep py-16 text-paper lg:py-20"
        >
          <div className="mx-auto max-w-6xl px-5">
            <p className="text-sm font-bold tracking-[0.18em] text-gold uppercase">
              On the counter
            </p>
            <h2 id="counter-title" className="mt-2 font-serif text-4xl font-bold">
              So much more than steak and sausages
            </h2>
            <ul className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
              {counter.map((item) => (
                <li key={item.title} className="border-t border-gold/60 pt-5">
                  <h3 className="font-serif text-2xl font-bold text-gold-soft">
                    {item.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-paper/85">{item.body}</p>
                </li>
              ))}
            </ul>
            <p className="mt-12 max-w-2xl border-l-2 border-gold pl-5 text-lg leading-relaxed">
              We also supply cafes, restaurants and pubs across south-east
              London. For trade enquiries, email{" "}
              <a
                href={`mailto:${business.email}`}
                className="font-bold text-gold-soft underline underline-offset-4"
              >
                {business.email}
              </a>
              .
            </p>
          </div>
        </section>

        <section id="family" aria-labelledby="family-title" className="py-16 lg:py-20">
          <div className="mx-auto max-w-6xl px-5">
            <Eyebrow>The family</Eyebrow>
            <h2 id="family-title" className="mt-2 font-serif text-4xl font-bold">
              Our butchers
            </h2>
            <ul className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {team.map((person) => (
                <li key={person.name}>
                  <Image
                    src={person.photo}
                    alt={`${person.name} outside the shop`}
                    placeholder="blur"
                    sizes="(min-width: 1024px) 350px, (min-width: 640px) 45vw, 90vw"
                    className="aspect-[4/5] w-full object-cover object-top"
                  />
                  <h3 className="mt-5 font-serif text-2xl font-bold">{person.name}</h3>
                  <p className="mt-1 text-sm font-bold tracking-wider text-oxblood uppercase">
                    {person.role}
                  </p>
                  <p className="mt-3 leading-relaxed text-ink/80">{person.bio}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer id="find-us" className="bg-fascia text-paper">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <Image
              src={logo}
              alt="Bell & Sons of Bermondsey"
              sizes="176px"
              className="h-22 w-auto"
            />
            <p className="mt-4 max-w-xs font-serif text-lg text-paper/85 italic">
              {business.tagline}.
            </p>
          </div>

          <div>
            <h2 className="text-sm font-bold tracking-[0.18em] text-gold uppercase">
              Find us
            </h2>
            {bermondsey.addressLines && (
              <address className="mt-3 leading-relaxed not-italic">
                {bermondsey.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
                <span className="block">{bermondsey.postcode}</span>
              </address>
            )}
            <p className="mt-3 text-paper/85">Hextable: opening soon</p>
          </div>

          <div>
            <h2 className="text-sm font-bold tracking-[0.18em] text-gold uppercase">
              Get in touch
            </h2>
            <ul className="mt-3 space-y-1 leading-relaxed">
              {bermondsey.phoneHref && (
                <li>
                  <a href={bermondsey.phoneHref} className="hover:text-gold-soft">
                    {bermondsey.phone}
                  </a>
                </li>
              )}
              <li>
                <a
                  href={`mailto:${business.email}`}
                  className="break-all hover:text-gold-soft"
                >
                  {business.email}
                </a>
              </li>
            </ul>
            <ul className="mt-5 flex gap-5 font-bold">
              <li>
                <a href={business.social.instagram} className="hover:text-gold-soft">
                  Instagram
                </a>
              </li>
              <li>
                <a href={business.social.facebook} className="hover:text-gold-soft">
                  Facebook
                </a>
              </li>
              <li>
                <a href={business.social.x} className="hover:text-gold-soft">
                  X
                </a>
              </li>
            </ul>
          </div>
        </div>
        <p className="border-t border-paper/15 px-5 py-5 text-center text-sm text-paper/60">
          &copy; {business.name}
        </p>
      </footer>

      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}
    </>
  );
}
