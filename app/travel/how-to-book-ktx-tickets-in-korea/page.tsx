import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "../../../components/SiteHeader";
import JsonLd from "../../../components/JsonLd";

const siteUrl = "https://haemilkorea.com";
const pageUrl = `${siteUrl}/travel/how-to-book-ktx-tickets-in-korea`;

const pageTitle = "How to Book KTX Tickets in Korea as a Foreign Visitor (2026)";
const pageDescription =
  "How to book KTX trains on KORAIL's official English site as a foreign visitor: non-member booking with email and password, choosing the right Seoul station, booking two months ahead, overseas cards, and checking your ticket.";

const korailSiteUrl = "https://www.korail.com/global/eng/main";
const korailBookingGuideUrl = "https://www.korail.com/global/eng/siteInfo/notice/26861";
const korailRefundGuideUrl = "https://www.korail.com/global/eng/siteInfo/notice/26863";
const korailPassGuideUrl = "https://www.korail.com/global/eng/siteInfo/notice/26862";

const linkClass =
  "font-semibold text-[var(--text)] underline decoration-[var(--accent)] decoration-2 underline-offset-4";

const shortVersion = [
  "You don't need a KORAIL membership. In its booking FAQ, which takes up the question of membership and Korean phone numbers, KORAIL explains that foreign travelers can book by entering an email address and a password. You use those later to find your ticket.",
  "KORAIL accepts credit cards issued outside Korea for online purchases.",
  "Since October 1, 2026, regular tickets open two months before departure (it used to be one month).",
  "Seoul has several departure stations. Picking the wrong one is the easiest mistake to make.",
];

const readyChecklist = [
  {
    title: "Your exact route and date.",
    text: "Know your departure station, arrival station, and roughly what time you'd like to leave.",
  },
  {
    title: "An email address you can access during your trip.",
    text: "",
  },
  {
    title: "A password you'll remember.",
    text: "KORAIL asks for it when you book as a non-member, and you'll need the same email and password to look up your ticket later. Keep your booking email and password somewhere secure, such as a password manager, so you can retrieve your ticket later.",
  },
  {
    title: "A card that works for overseas online payments.",
    text: "KORAIL accepts overseas-issued credit cards, but your bank still decides whether an international online payment goes through.",
  },
];

const seoulStations = [
  {
    station: "Seoul Station",
    use: "Downtown hub; Gyeongbu Line KTX (toward Busan) and Gangneung Line KTX",
  },
  {
    station: "Yongsan Station",
    use: "Honam and Jeolla Line KTX (toward the southwest)",
  },
  {
    station: "Cheongnyangni Station",
    use: "Northeastern Seoul; routes toward Gangwon and Gyeongbuk, including KTX-Eum",
  },
  {
    station: "Suseo Station",
    use: "Gangnam and Songpa area; Gyeongbu and Honam Line high-speed trains",
  },
];

const ticketChecks = [
  "the date and departure time",
  "the departure and arrival stations",
  "the train and your car and seat number",
];

const travelDayTips = [
  {
    title: "You don't need to print your ticket.",
    text: "A mobile ticket works. KORAIL notes, though, that screenshots or photos of a ticket may not be accepted, so be ready to show the ticket itself on your phone.",
  },
  {
    title: "Double-check the station before you leave your hotel,",
    text: "especially in Seoul.",
  },
  {
    title: "Your T-money card is not a train ticket.",
    text: "It's for subways and city buses. Your KTX ticket is separate.",
  },
];

const childFares = [
  { group: "Ages 6 to 12:", detail: "50% off." },
  { group: "Under 6:", detail: "75% off when they have their own seat." },
  { group: "One infant per adult", detail: "can travel free without a reserved seat." },
];

const sources = [
  { label: "KORAIL — official website for foreign visitors", href: korailSiteUrl },
  { label: "KORAIL — How to Book Train Tickets in Korea (Nov 20, 2026)", href: korailBookingGuideUrl },
  { label: "KORAIL — Ticket Changes & Refunds (Nov 20, 2026)", href: korailRefundGuideUrl },
  { label: "KORAIL — How to Use KORAIL PASS (Nov 20, 2026)", href: korailPassGuideUrl },
  {
    label: "KORAIL press release — first month of high-speed rail integration (Oct 8, 2026, Korean)",
    href: "https://info.korail.com/info/selectBbsNttView.do?bbsNo=199&key=911&nttNo=27403",
  },
  {
    label: "KORAIL press release — foreign-language booking and overseas cards (Dec 22, 2023, Korean)",
    href: "https://info.korail.com/info/selectBbsNttView.do?bbsNo=199&key=911&nttNo=20635",
  },
];

const relatedGuides = [
  {
    label: "Travel guide",
    title: "3 Days in Gangneung, Korea: A Local's Honest Food & Beach Trip",
    description:
      "A local's honest 3-day Gangneung trip: KTX from Seoul, jjamppong sundubu, black sesame coffee, long queues, and slow walks on Gangmun Beach.",
    href: "/travel/3-days-in-gangneung",
  },
  {
    label: "Travel guide",
    title: "Gangneung Travel Guide for First-Time Visitors",
    description:
      "Korea’s east coast city for clear sea views, seafood, markets, coffee, and the BTS Bus Stop near Jumunjin and Hyangho Beach.",
    href: "/travel/gangneung-travel-guide-first-time",
  },
  {
    label: "Travel guide",
    title: "How to use a T-money card in Korea",
    description:
      "A local-friendly guide to buying, recharging, tapping, transferring, and avoiding common T-money mistakes on Korean subways and buses.",
    href: "/travel/how-to-use-t-money-card-in-korea",
  },
  {
    label: "Travel guide",
    title: "How to get around Seoul for first-time visitors",
    description:
      "A practical Seoul transport guide for first-time visitors, with subway, taxi, rush hour, airport routes, walking, maps, and local trade-offs.",
    href: "/travel/how-to-get-around-seoul-first-time",
  },
];

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: "/travel/how-to-book-ktx-tickets-in-korea",
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: pageUrl,
    siteName: "HAEMIL",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
  },
};

export default function HowToBookKtxTicketsInKoreaPage() {
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: pageTitle,
      description: pageDescription,
      url: pageUrl,
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": pageUrl,
      },
      author: {
        "@type": "Organization",
        name: "HAEMIL",
        url: siteUrl,
      },
      publisher: {
        "@type": "Organization",
        name: "HAEMIL",
        url: siteUrl,
      },
      inLanguage: "en",
      about: [
        {
          "@type": "Thing",
          name: "KTX",
        },
        {
          "@type": "Thing",
          name: "KORAIL train tickets",
        },
        {
          "@type": "Thing",
          name: "Korea travel",
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: siteUrl,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Travel",
          item: `${siteUrl}/travel`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "How to Book KTX Tickets in Korea",
          item: pageUrl,
        },
      ],
    },
  ];

  return (
    <>
      <JsonLd data={structuredData} />

      <main className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
        <section className="mx-auto max-w-6xl px-5 py-6 md:px-8">
          <SiteHeader />

          <article className="mt-8 rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-6 md:p-10">
            <Link
              href="/travel"
              className="mb-6 inline-flex text-sm font-semibold text-[var(--accent)]"
            >
              ← Back to Travel
            </Link>

            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[var(--gold)]">
              Travel guide
            </p>

            <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
              {pageTitle}
            </h1>

            <p className="mt-6 max-w-3xl text-sm italic leading-7 text-[var(--muted)] md:text-base">
              Facts checked against KORAIL&apos;s official foreign-language website and notices on
              December 3, 2026. The booking steps follow KORAIL&apos;s own instructions; I didn&apos;t
              run a test payment for this guide.
            </p>

            <div className="mt-6 max-w-3xl space-y-4 text-base leading-8 text-[var(--muted)] md:text-lg">
              <p>
                In September 2026, I took the KTX from Seoul Station to Gangneung Station, then took
                the train back to Seoul at the end of the trip. The ride itself was the easy part.
                For many visitors, the confusing part comes earlier: which website to use, which
                Seoul station to pick, and whether you need a Korean phone number.
              </p>
              <p>
                This guide sticks to what KORAIL, Korea&apos;s national railway, says on its official
                site. Where something depends on your card, the date, or the train, I&apos;ll say so
                instead of guessing.
              </p>
            </div>
          </article>

          <section className="mt-10 rounded-[2rem] border border-[var(--border)] bg-[var(--card)] p-6 md:p-8">
            <h2 className="text-2xl font-semibold text-[var(--text)]">The short version</h2>

            <ul className="mt-4 space-y-3 text-base leading-7 text-[var(--muted)] md:text-lg">
              <li className="flex gap-3">
                <span className="text-[var(--celadon)]">•</span>
                <span>
                  Book on{" "}
                  <a href={korailSiteUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    KORAIL&apos;s official website for foreign visitors
                  </a>
                  . It&apos;s available in English and nine other languages, and you don&apos;t need to
                  install an app.
                </span>
              </li>
              {shortVersion.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="text-[var(--celadon)]">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-10 rounded-[2rem] border border-[var(--border)] bg-[var(--card)] p-6 md:p-8">
            <div className="space-y-10 text-base leading-8 text-[var(--muted)] md:text-lg">
              <div className="space-y-4">
                <h2 className="text-2xl font-semibold text-[var(--text)]">
                  Before you start: four things to have ready
                </h2>

                <ol className="space-y-3">
                  {readyChecklist.map((item, index) => (
                    <li key={item.title}>
                      {index + 1}.{" "}
                      <strong className="font-semibold text-[var(--text)]">{item.title}</strong>
                      {item.text ? ` ${item.text}` : null}
                    </li>
                  ))}
                </ol>
              </div>

              <div className="space-y-4">
                <h2 className="text-2xl font-semibold text-[var(--text)]">
                  Pick the right Seoul station first
                </h2>

                <p>
                  This is the part I&apos;d slow down on. &quot;Seoul&quot; in a search box
                  doesn&apos;t always mean Seoul Station, and different stations serve different
                  lines. KORAIL&apos;s own booking guide lists four main departure points in Seoul:
                </p>

                <div className="overflow-hidden rounded-[1.25rem] border border-[var(--border)] bg-[var(--surface)]">
                  <table className="w-full border-collapse text-left text-sm leading-6 md:text-base">
                    <caption className="sr-only">Main KORAIL departure stations in Seoul</caption>
                    <thead>
                      <tr className="text-[var(--text)]">
                        <th scope="col" className="px-4 py-3 font-semibold">
                          Station
                        </th>
                        <th scope="col" className="px-4 py-3 font-semibold">
                          What it&apos;s mainly used for (per KORAIL)
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {seoulStations.map((row) => (
                        <tr key={row.station} className="border-t border-[var(--border)]">
                          <th
                            scope="row"
                            className="w-[38%] px-4 py-3 align-top font-semibold text-[var(--text)] md:w-[28%]"
                          >
                            {row.station}
                          </th>
                          <td className="px-4 py-3 text-[var(--muted)]">{row.use}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <p>
                  One recent change: the high-speed trains from Suseo, formerly called SRT, were
                  renamed <strong className="font-semibold text-[var(--text)]">KTX-Sancheon</strong>{" "}
                  on September 1, 2026, as part of the merger of Korea&apos;s high-speed rail
                  services. You can book them on the same KORAIL website. If you&apos;re reading an
                  older guide that says Suseo is &quot;SRT only&quot; or needs a separate site,
                  it&apos;s out of date.
                </p>

                <p>
                  For Gangneung, I left from Seoul Station. Whatever your route is, check the station
                  name on your ticket, not just the city.
                </p>
              </div>

              <div className="space-y-6">
                <div className="space-y-4">
                  <h2 className="text-2xl font-semibold text-[var(--text)]">
                    How to book, step by step
                  </h2>
                  <p>
                    These are the steps KORAIL describes for its foreign-language website, with notes
                    on where people tend to get stuck.
                  </p>
                </div>

                <div className="space-y-3">
                  <h3 className="text-xl font-semibold text-[var(--text)]">
                    1. Open the official site and choose your language
                  </h3>
                  <p>
                    Go to{" "}
                    <a href={korailSiteUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
                      korail.com/global/eng/main
                    </a>
                    . You can switch to another language from the language menu at the top.
                  </p>
                </div>

                <div className="space-y-3">
                  <h3 className="text-xl font-semibold text-[var(--text)]">2. Search for trains</h3>
                  <p>
                    Enter your departure station, arrival station, date, and number of passengers,
                    then search.
                  </p>
                  <p>
                    When you pick the date, you also choose a time. The results show trains leaving{" "}
                    <strong className="font-semibold text-[var(--text)]">after</strong>{" "}that time. If
                    you set it too late, earlier trains won&apos;t show up, so start a little earlier
                    than you need.
                  </p>
                </div>

                <div className="space-y-3">
                  <h3 className="text-xl font-semibold text-[var(--text)]">
                    3. Choose a train and a seat
                  </h3>
                  <p>
                    Compare the departure and arrival times and the train type. KORAIL sells KTX and
                    several conventional trains (such as ITX-Saemaeul and Mugunghwa) on the same site.
                    If speed matters, look for KTX. If you&apos;re flexible, slower trains can be worth
                    comparing.
                  </p>
                  <p>
                    KORAIL&apos;s guide says you can view a seat map and choose your seat. If you&apos;re
                    traveling with others, you can book several passengers in one booking by setting
                    the passenger types and number.
                  </p>
                </div>

                <div className="space-y-3">
                  <h3 className="text-xl font-semibold text-[var(--text)]">4. Enter your details and pay</h3>
                  <p>
                    As a non-member, you enter the information KORAIL asks for, including the email
                    address and password mentioned above. Then you pay by card.
                  </p>
                  <p>
                    If a payment fails, don&apos;t keep retrying right away. First check whether your
                    bank allows international online payments or sent you a verification request. Then
                    look in <strong className="font-semibold text-[var(--text)]">MY TICKET</strong>{" "}to
                    see whether a ticket was issued before you try again, so you don&apos;t book twice.
                    KORAIL occasionally posts notices about card payment outages, so check the notice
                    board if something seems off.
                  </p>
                </div>

                <div className="space-y-3">
                  <h3 className="text-xl font-semibold text-[var(--text)]">
                    5. Check your ticket in MY TICKET
                  </h3>
                  <p>
                    After paying, open <strong className="font-semibold text-[var(--text)]">MY TICKET</strong>{" "}
                    (it&apos;s in the site menu) and check:
                  </p>
                  <ul className="space-y-2">
                    {ticketChecks.map((item) => (
                      <li key={item} className="flex gap-3">
                        <span className="text-[var(--celadon)]">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <p>If anything looks wrong, sort it out before your travel day.</p>
                </div>
              </div>

              <div className="space-y-4">
                <h2 className="text-2xl font-semibold text-[var(--text)]">When can you book?</h2>
                <p>
                  Regular tickets open{" "}
                  <strong className="font-semibold text-[var(--text)]">two months before departure</strong>
                  , a change that took effect on October 1, 2026. Booking times follow Korea Standard
                  Time (KST).
                </p>
                <p>
                  Holiday periods such as Seollal (Lunar New Year) and Chuseok can have their own
                  separate sale schedules. If you&apos;re traveling around those holidays, check
                  KORAIL&apos;s notices for the exact dates.
                </p>
                <p>
                  If you&apos;re going somewhere popular on a weekend, book as soon as your plans are
                  set. On my Gangneung trip, the advice I&apos;d give a friend was simple: don&apos;t
                  count on getting a weekend seat at the last minute.
                </p>
              </div>

              <div className="space-y-4">
                <h2 className="text-2xl font-semibold text-[var(--text)]">On the day of travel</h2>
                <ul className="space-y-3">
                  {travelDayTips.map((tip) => (
                    <li key={tip.title} className="flex gap-3">
                      <span className="text-[var(--celadon)]">•</span>
                      <span>
                        <strong className="font-semibold text-[var(--text)]">{tip.title}</strong>{" "}
                        {tip.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4">
                <h2 className="text-2xl font-semibold text-[var(--text)]">Changing or refunding a ticket</h2>
                <p>According to KORAIL&apos;s guide:</p>
                <ul className="space-y-3">
                  <li className="flex gap-3">
                    <span className="text-[var(--celadon)]">•</span>
                    <span>
                      Tickets booked on the website can be refunded on the website through{" "}
                      <strong className="font-semibold text-[var(--text)]">MY TICKET</strong>, as long
                      as you request it before departure. After the train leaves, refunds are handled at
                      a station ticket office.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-[var(--celadon)]">•</span>
                    <span>
                      To change to a different train time, KORAIL&apos;s guide says to present your
                      ticket at a station ticket office before departure.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-[var(--celadon)]">•</span>
                    <span>
                      If you miss your train, you can&apos;t simply board the next one with the same
                      ticket. You&apos;d need to refund it and buy a new one.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-[var(--celadon)]">•</span>
                    <span>
                      Refund fees depend on how close to departure you cancel and on the day of the
                      week. They&apos;re free in some cases and higher closer to departure. Check{" "}
                      <a
                        href={korailRefundGuideUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={linkClass}
                      >
                        KORAIL&apos;s refund guide
                      </a>{" "}
                      for the current table before you cancel.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="space-y-4">
                <h2 className="text-2xl font-semibold text-[var(--text)]">Official site or a reseller?</h2>
                <p>
                  You&apos;ll also find KTX tickets on travel booking sites. KORAIL itself warns that
                  some sellers offer tickets at prices different from the official fare, and that
                  tickets bought elsewhere follow that seller&apos;s refund and change rules, not
                  KORAIL&apos;s.
                </p>
                <p>
                  If you buy somewhere else, compare the price with the official site and read the
                  refund conditions first.
                </p>
              </div>

              <div className="space-y-4">
                <h2 className="text-2xl font-semibold text-[var(--text)]">Do you need a KORAIL Pass?</h2>
                <p>Probably not, if you&apos;re only making one or two train trips.</p>
                <p>
                  The <strong className="font-semibold text-[var(--text)]">KORAIL PASS</strong>{" "}is a
                  separate product, sold only to foreign visitors. You choose a 2-, 3-, 4-, or 5-day
                  pass and use your travel days within 10 days of the start date. It can make sense if
                  you&apos;re hopping between several cities.
                </p>
                <p>
                  With a pass, you still reserve seats separately through the site. For a single trip
                  like Seoul to Gangneung and back, regular tickets are usually simpler. KORAIL has a{" "}
                  <a href={korailPassGuideUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    guide comparing the pass and regular tickets
                  </a>{" "}
                  if you&apos;re deciding.
                </p>
              </div>

              <div className="space-y-4">
                <h2 className="text-2xl font-semibold text-[var(--text)]">Traveling with kids</h2>
                <p>KORAIL&apos;s booking guide lists these fares:</p>
                <ul className="space-y-3">
                  {childFares.map((fare) => (
                    <li key={fare.group} className="flex gap-3">
                      <span className="text-[var(--celadon)]">•</span>
                      <span>
                        <strong className="font-semibold text-[var(--text)]">{fare.group}</strong>{" "}
                        {fare.detail}
                      </span>
                    </li>
                  ))}
                </ul>
                <p>Choose the right passenger type when you book.</p>
              </div>

              <div className="space-y-4">
                <h2 className="text-2xl font-semibold text-[var(--text)]">If you need help</h2>
                <p>
                  The foreign-language KORAIL site lists its call center as{" "}
                  <strong className="font-semibold text-[var(--text)]">+82-1599-7777</strong>{" "}
                  (08:00–20:00 Korea time). The site also has a chat link.
                </p>
              </div>

              <div className="space-y-4">
                <h2 className="text-2xl font-semibold text-[var(--text)]">Where I went with the KTX</h2>
                <p>
                  If you&apos;re booking Seoul to Gangneung, here&apos;s what the trip looked like on
                  the other end: the long restaurant waits, the black sesame coffee, and the slow walks
                  by the sea. You can read it in my{" "}
                  <Link href="/travel/3-days-in-gangneung" className={linkClass}>
                    three-day Gangneung travel diary
                  </Link>
                  .
                </p>
              </div>

              <div className="space-y-4 border-t border-[var(--border)] pt-8">
                <h2 className="text-xl font-semibold text-[var(--text)]">
                  Sources (checked December 3, 2026)
                </h2>
                <ul className="space-y-2 text-sm leading-7 md:text-base">
                  {sources.map((source) => (
                    <li key={source.href} className="flex gap-3">
                      <span className="text-[var(--celadon)]">•</span>
                      <a href={source.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                        {source.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <section className="mt-10 rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-6 md:p-8">
            <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[var(--gold)]">
                  Keep exploring
                </p>

                <h2 className="mt-3 text-3xl font-semibold">Related travel guides</h2>
              </div>

              <Link
                href="/travel"
                className="text-sm font-semibold text-[var(--accent)] transition hover:opacity-80"
              >
                See all Travel →
              </Link>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {relatedGuides.map((guide) => (
                <Link
                  key={guide.href}
                  href={guide.href}
                  className="group rounded-[1.5rem] border border-[var(--border)] bg-[var(--card)] p-5 transition hover:-translate-y-1 hover:shadow-md"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--celadon)]">
                    {guide.label}
                  </p>

                  <h3 className="mt-3 text-xl font-semibold text-[var(--text)]">{guide.title}</h3>

                  <p className="mt-3 text-sm leading-6 text-[var(--muted)]">{guide.description}</p>

                  <p className="mt-4 text-sm font-semibold text-[var(--accent)]">Read guide →</p>
                </Link>
              ))}
            </div>
          </section>
        </section>
      </main>
    </>
  );
}
