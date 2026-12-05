import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "../../../components/SiteHeader";
import JsonLd from "../../../components/JsonLd";

const siteUrl = "https://haemilkorea.com";
const pagePath = "/travel/korea-tax-refund-guide-for-tourists";
const pageUrl = `${siteUrl}${pagePath}`;

const pageTitle = "Korea Tax Refund Guide: Shopping & Incheon Airport";
const pageHeading = "Korea Tax Refund Guide for Tourists: From Shopping to the Airport";
const pageDescription =
  "Learn how tax refunds work in Korea: who qualifies, immediate refunds, refund slips, Incheon Airport steps, checked baggage, and current limits.";

const linkClass =
  "font-semibold text-[var(--text)] underline decoration-[var(--accent)] decoration-2 underline-offset-4";
const strongClass = "font-semibold text-[var(--text)]";
// Section headings sit below the sticky site header when reached by an anchor.
const anchorClass = "scroll-mt-32 md:scroll-mt-24";
const h2Class = `${anchorClass} text-2xl font-semibold text-[var(--text)]`;
const h3Class = `${anchorClass} text-xl font-semibold text-[var(--text)]`;
const cardClass =
  "rounded-[1.25rem] border border-[var(--border)] bg-[var(--surface)] p-4 md:p-5";

const officialSources = [
  {
    label: "Incheon International Airport, Domestic Tax Refund",
    href: "https://www.airport.kr/ap_en/1425/subview.do",
  },
  {
    label: "Korea Tourism Organization, Comprehensive Tax Refund Guide",
    href: "https://english.visitkorea.or.kr/svc/contents/infoBscView.do?vcontsId=248765",
  },
  {
    label: "Korea Tourism Organization, Duty Free & Tax Refunds",
    href: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?menuSn=456&vcontsId=140736",
  },
  {
    label: "Seoul Tourism Organization, Tax Refund",
    href: "https://english.visitseoul.net/Tax-Refund",
  },
  {
    label: "Korea Customs Service, Incheon Airport Customs (TAX-Refund, Korean)",
    href: "https://www.customs.go.kr/incheon_airport/cm/cntnts/cntntsView.do?mi=12547&cntntsId=6688",
  },
];

const lawSourceUrl = "https://www.law.go.kr/LSW/lsInfoP.do?efYd=20260102&lsiSeq=280877";

const notEligible = [
  "Food and drinks you consume in Korea",
  "Services like massages",
  "Anything you've opened or used before leaving",
  "Tobacco",
  "Items restricted by law",
  "Duty-free purchases",
];

const koreanPhrases = [
  {
    korean: "택스리펀 돼요?",
    romanization: "Taekseu-ripeon dwaeyo?",
    meaning: "Can I get a tax refund here?",
  },
  {
    korean: "즉시 환급 돼요?",
    romanization: "Jeuksi hwan-geup dwaeyo?",
    meaning: "Can you take the tax off now?",
  },
  {
    korean: "여권 여기 있어요.",
    romanization: "Yeogwon yeogi isseoyo.",
    meaning: "Here's my passport.",
  },
  {
    korean: "환급 영수증 주세요.",
    romanization: "Hwan-geup yeongsujeung juseyo.",
    meaning: "Can I have the refund receipt, please?",
  },
];

const departureStages = [
  {
    stage: "1. Before security",
    where: "Departure hall (check-in area)",
    what: "Tax refund kiosk, and the customs desk if the kiosk sends you there. Customs confirms that the goods are leaving Korea.",
  },
  {
    stage: "2. After security and immigration",
    where: "Duty-free area (3F)",
    what: "Refund counter or kiosk. This is where you collect the money.",
  },
];

const refundLocations = [
  {
    terminal: "Terminal 1",
    counter: "3F duty-free area, near Gate 28. 07:00–22:00",
    kiosks:
      "Open 24 hours. Near Gate 28 (3F duty-free area) and in the Concourse (3F, next to the central pharmacy)",
  },
  {
    terminal: "Terminal 2",
    counter: "3F duty-free area, across from Gate 250, near Gate 253. 07:00–21:30",
    kiosks: "Open 24 hours. Across from Gate 250, near Gate 253 (3F duty-free area)",
  },
];

const checklist = [
  "Passport in hand",
  "Any printed refund vouchers and other refund records ready, matched to the items",
  "Refund items unopened, unused, and easy to reach",
  "You know which purchases were immediate refunds (nothing to claim for those)",
];

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: pagePath,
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

function Bullet() {
  return (
    <span aria-hidden="true" className="text-[var(--celadon)]">
      •
    </span>
  );
}

function StepNumber({ value }: { value: number }) {
  return (
    <span
      aria-hidden="true"
      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-sm font-semibold text-[var(--accent)]"
    >
      {value}
    </span>
  );
}

export default function KoreaTaxRefundGuidePage() {
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: pageHeading,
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
          name: "Tax refund in Korea",
        },
        {
          "@type": "Thing",
          name: "Incheon International Airport",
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
          name: "Korea Tax Refund Guide for Tourists",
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
              {pageHeading}
            </h1>

            <div className="mt-6 max-w-3xl space-y-4 text-base leading-8 text-[var(--muted)] md:text-lg">
              <p>
                Shopping in Korea comes with a small bonus for eligible visitors: you can often get
                part of the tax back. The important part is knowing whether the refund was applied at
                checkout or still needs to be claimed before departure. If you&apos;re checking a bag,
                make sure any refund-eligible goods remain available until you&apos;ve completed the
                required airport steps.
              </p>
            </div>

            <p className="mt-6 max-w-3xl text-sm italic leading-7 text-[var(--muted)] md:text-base">
              Last checked against official sources: December 4, 2026.
            </p>
          </article>

          <nav
            aria-labelledby="where-are-you-title"
            className="mt-10 rounded-[2rem] border border-[var(--border)] bg-[var(--card)] p-6 md:p-8"
          >
            <h2 id="where-are-you-title" className="text-2xl font-semibold text-[var(--text)]">
              Where are you right now?
            </h2>

            <ul className="mt-5 grid gap-3 md:grid-cols-3">
              <li className={cardClass}>
                <p className={strongClass}>Haven&apos;t shopped yet?</p>
                <p className="mt-2 text-sm leading-6 text-[var(--muted)] md:text-base md:leading-7">
                  See{" "}
                  <a href="#who-is-eligible" className={linkClass}>
                    who can get a refund
                  </a>{" "}
                  and{" "}
                  <a href="#immediate-refund" className={linkClass}>
                    how to get the tax taken off at checkout
                  </a>
                  .
                </p>
              </li>
              <li className={cardClass}>
                <p className={strongClass}>Already have a tax refund slip or record?</p>
                <p className="mt-2 text-sm leading-6 text-[var(--muted)] md:text-base md:leading-7">
                  See{" "}
                  <a href="#refund-slip" className={linkClass}>
                    how to claim your refund
                  </a>
                  , including{" "}
                  <a href="#downtown-refund" className={linkClass}>
                    getting paid in the city
                  </a>
                  .
                </p>
              </li>
              <li className={cardClass}>
                <p className={strongClass}>On your way to the airport?</p>
                <p className="mt-2 text-sm leading-6 text-[var(--muted)] md:text-base md:leading-7">
                  Go to{" "}
                  <a href="#incheon-airport" className={linkClass}>
                    Incheon Airport, step by step
                  </a>
                  ,{" "}
                  <a href="#checked-baggage" className={linkClass}>
                    checked baggage
                  </a>
                  , and the{" "}
                  <a href="#checklist" className={linkClass}>
                    final checklist
                  </a>
                  .
                </p>
              </li>
            </ul>
          </nav>

          <section
            aria-labelledby="quick-answer"
            className="mt-10 rounded-[2rem] border border-[var(--border)] bg-[var(--card)] p-6 md:p-8"
          >
            <h2 id="quick-answer" className={h2Class}>
              The quick answer
            </h2>

            <ul className="mt-4 space-y-3 text-base leading-7 text-[var(--muted)] md:text-lg">
              <li className="flex gap-3">
                <Bullet />
                <span>
                  Shop where you see a{" "}
                  <strong className={strongClass}>&quot;Tax Free&quot; or &quot;Tax Refund&quot;</strong>{" "}
                  sign, spend <strong className={strongClass}>at least ₩15,000 in one purchase</strong>
                  , and show your passport when you pay.
                </span>
              </li>
              <li className="flex gap-3">
                <Bullet />
                <span>
                  Some stores apply the refund <strong className={strongClass}>at the register</strong>
                  . If that happens, there is no second refund to claim for those items.
                </span>
              </li>
              <li className="flex gap-3">
                <Bullet />
                <span>
                  Other stores issue a{" "}
                  <strong className={strongClass}>tax refund voucher or record</strong>{" "}for a later
                  refund. Follow the city or airport procedure, and show the goods to customs if
                  requested.
                </span>
              </li>
              <li className="flex gap-3">
                <Bullet />
                <span>
                  The refund is{" "}
                  <strong className={strongClass}>not simply 10% of the price you paid</strong>.{" "}
                  <a href="#how-much" className={linkClass}>
                    Here&apos;s how the amount works
                  </a>
                  .
                </span>
              </li>
            </ul>
          </section>

          <section className="mt-10 rounded-[2rem] border border-[var(--border)] bg-[var(--card)] p-6 md:p-8">
            <div className="space-y-12 text-base leading-8 text-[var(--muted)] md:text-lg">
              <div className="space-y-4">
                <h2 id="duty-free-vs-tax-refund" className={h2Class}>
                  Duty free vs. tax refund
                </h2>
                <p>
                  <strong className={strongClass}>Duty free shops</strong>{" "}(the big airport and
                  downtown stores run by companies like Lotte, Shilla, and Shinsegae) sell at prices
                  that already exclude taxes. There&apos;s nothing to claim later, and duty-free
                  purchases aren&apos;t eligible for a tax refund.
                </p>
                <p>
                  <strong className={strongClass}>Tax refund stores</strong>, often marked &quot;Tax
                  Free&quot; or &quot;Tax Refund,&quot; are regular shops: cosmetics shops, clothing
                  stores, department stores, pharmacies, and more. You pay a price that includes tax
                  and get the tax back, either right at the register or later with a slip.
                </p>
                <p>
                  The sign doesn&apos;t always tell you <em>which</em>{" "}of those two you&apos;ll get.
                  Ask before you pay.
                </p>
              </div>

              <div className="space-y-4">
                <h2 id="who-is-eligible" className={h2Class}>
                  Who is eligible?
                </h2>
                <p>
                  For ordinary shopping tax refunds, you generally need to be a non-resident visitor
                  who does not earn income in Korea. Eligible groups include:
                </p>
                <ul className="space-y-3">
                  <li className="flex gap-3">
                    <Bullet />
                    <span>
                      A foreign visitor who has been in Korea{" "}
                      <strong className={strongClass}>for less than six months</strong>, or
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <Bullet />
                    <span>
                      An overseas Korean who has lived abroad for at least two years and is staying in
                      Korea for three months or less.
                    </span>
                  </li>
                </ul>
                <p>
                  You can&apos;t get a refund if you live or work in Korea long-term, if you&apos;re a
                  diplomat or a member of the US or UN forces stationed in Korea, or if the purchase is
                  made under a company name or by someone else on your behalf.
                </p>
                <p>
                  <strong className={strongClass}>What counts:</strong>{" "}most new goods that include
                  tax, such as cosmetics, clothing, shoes, bags, accessories, perfume, home appliances,
                  and ginseng.
                </p>
                <p>
                  For ideas about eligible souvenirs, see HAEMIL’s{" "}
                  <Link href="/travel/what-to-buy-in-korea-first-time" className={linkClass}>
                    What to Buy in Korea
                  </Link>{" "}
                  guide. Always check whether a particular purchase qualifies at the store.
                </p>
                <p>
                  <strong className={strongClass}>What doesn&apos;t count:</strong>
                </p>
                <ul className="space-y-2">
                  {notEligible.map((item) => (
                    <li key={item} className="flex gap-3">
                      <Bullet />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p>
                  <strong className={strongClass}>Timing:</strong>{" "}the goods have to leave Korea{" "}
                  <strong className={strongClass}>within three months</strong>{" "}of the purchase date.
                </p>
              </div>

              <div className="space-y-4">
                <h2 id="immediate-refund" className={h2Class}>
                  Option 1: Immediate refund at checkout
                </h2>
                <p>This is often the simplest option: the refund is applied when you pay.</p>
                <ol className="space-y-3">
                  <li className="flex gap-3">
                    <StepNumber value={1} />
                    <span>
                      Tell the staff you&apos;d like a tax refund{" "}
                      <strong className={strongClass}>before</strong>{" "}they ring you up.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <StepNumber value={2} />
                    <span>Show your passport. The store checks your eligibility with it.</span>
                  </li>
                  <li className="flex gap-3">
                    <StepNumber value={3} />
                    <span>Pay the price with the tax already taken off.</span>
                  </li>
                </ol>

                <p>
                  <strong className={strongClass}>The limits</strong>
                </p>
                <ul className="grid gap-3 md:grid-cols-2">
                  <li className={cardClass}>
                    Each purchase must be{" "}
                    <strong className={strongClass}>at least ₩15,000 and under ₩1,000,000</strong>.
                  </li>
                  <li className={cardClass}>
                    Your immediate-refund purchases during your stay can add up to{" "}
                    <strong className={strongClass}>₩5,000,000 in total</strong>.
                  </li>
                </ul>
                <p>
                  If a purchase is over these limits, ask whether the store can give you a regular
                  refund slip instead. Refunds claimed at the airport don&apos;t have an overall
                  spending cap.
                </p>
                <p>
                  <strong className={strongClass}>How to tell it worked:</strong>{" "}check your checkout
                  receipt and ask staff to confirm that the immediate refund was applied. Do not rely on
                  comparing the amount paid with a price tag alone; store prices and discounts may make
                  that unclear.
                </p>

                <h3 className={`${h3Class} pt-4`}>
                  What happens at the airport after an immediate refund?
                </h3>
                <ul className="space-y-3">
                  <li className="flex gap-3">
                    <Bullet />
                    <span>
                      <strong className={strongClass}>You don&apos;t claim anything.</strong>{" "}The
                      refund has already been given, so there&apos;s no reason to line up at a refund
                      counter for these items.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <Bullet />
                    <span>
                      <strong className={strongClass}>
                        The goods still have to leave Korea within three months of purchase.
                      </strong>{" "}
                      Keeping them in Korea can violate the refund conditions.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <Bullet />
                    <span>
                      <strong className={strongClass}>Customs can still choose to check them.</strong>{" "}
                      Keep the goods unused and available for inspection until you complete the
                      relevant departure steps, and follow customs instructions if asked.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="space-y-4">
                <h2 id="refund-slip" className={h2Class}>
                  Option 2: Getting a tax refund slip
                </h2>
                <p>
                  At stores that do not offer immediate refunds, you generally pay the full price and
                  claim the refund later. The key is making sure the store has issued a valid refund
                  record.
                </p>
                <ol className="space-y-3">
                  <li className="flex gap-3">
                    <StepNumber value={1} />
                    <span>Show your passport and say you want a tax refund.</span>
                  </li>
                  <li className="flex gap-3">
                    <StepNumber value={2} />
                    <span>
                      Ask for a <strong className={strongClass}>tax refund voucher or record</strong>,
                      not just an ordinary sales receipt. Participating stores commonly provide a
                      printed refund slip; some may use electronic records. The Korea Tourism
                      Organization says a printed voucher may show &quot;Tax Refundable.&quot;
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <StepNumber value={3} />
                    <span>
                      Keep any printed voucher and purchase receipt, and make sure you can identify the
                      items associated with the refund record.
                    </span>
                  </li>
                </ol>
                <p>
                  <strong className={strongClass}>
                    A normal sales receipt alone does not prove that a tax refund was registered.
                  </strong>{" "}
                  Before leaving the store, confirm that the refund record was issued and ask how to
                  use it at the airport or a downtown booth.
                </p>

                <h3 className={`${h3Class} pt-4`}>Simple Korean you can use at the register</h3>
                {/* Phones: one card per phrase, so the three columns never need sideways scrolling. */}
                <dl className="space-y-3 md:hidden">
                  {koreanPhrases.map((phrase) => (
                    <div key={phrase.korean} className={cardClass}>
                      <dt lang="ko" className="font-semibold text-[var(--text)]">
                        {phrase.korean}
                      </dt>
                      <dd className="mt-1 text-base leading-7">
                        <span className="block">
                          <span className="sr-only">Romanization: </span>
                          {phrase.romanization}
                        </span>
                        <span className="block">
                          <span className="sr-only">Meaning: </span>
                          {phrase.meaning}
                        </span>
                      </dd>
                    </div>
                  ))}
                </dl>
                <div className="hidden overflow-x-auto rounded-[1.25rem] border border-[var(--border)] bg-[var(--surface)] md:block">
                  <table className="w-full border-collapse text-left text-sm leading-6 md:text-base">
                    <caption className="sr-only">
                      Korean phrases for asking about a tax refund
                    </caption>
                    <thead>
                      <tr className="text-[var(--text)]">
                        <th scope="col" className="px-4 py-3 font-semibold">
                          Korean
                        </th>
                        <th scope="col" className="px-4 py-3 font-semibold">
                          Romanization
                        </th>
                        <th scope="col" className="px-4 py-3 font-semibold">
                          Meaning
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {koreanPhrases.map((phrase) => (
                        <tr key={phrase.korean} className="border-t border-[var(--border)]">
                          <th
                            scope="row"
                            lang="ko"
                            className="px-4 py-3 align-top font-semibold text-[var(--text)]"
                          >
                            {phrase.korean}
                          </th>
                          <td className="px-4 py-3 align-top text-[var(--muted)]">
                            {phrase.romanization}
                          </td>
                          <td className="px-4 py-3 align-top text-[var(--muted)]">
                            {phrase.meaning}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <h3 id="downtown-refund" className={`${h3Class} pt-4`}>
                  Claiming a slip in the city
                </h3>
                <p>
                  Some refund companies run downtown booths where you can get your money{" "}
                  <strong className={strongClass}>before</strong>{" "}you leave Korea. It&apos;s two
                  separate steps:
                </p>
                <div className="grid gap-3 md:grid-cols-2">
                  <div className={cardClass}>
                    <p className={strongClass}>Step 1: Get the money early (in the city)</p>
                    <ul className="mt-3 space-y-3 text-base leading-7">
                      <li className="flex gap-3">
                        <Bullet />
                        <span>
                          Bring your passport, the refund slip, the items, and an international credit
                          card. Official guides list the card as required, and refund companies are
                          allowed to ask for a guarantee until your export is confirmed.
                        </span>
                      </li>
                      <li className="flex gap-3">
                        <Bullet />
                        <span>
                          The limit is{" "}
                          <strong className={strongClass}>
                            ₩6,000,000 or less for a single purchase, tax included
                          </strong>
                          .
                        </span>
                      </li>
                      <li className="flex gap-3">
                        <Bullet />
                        <span>A downtown booth only handles slips from its own company.</span>
                      </li>
                    </ul>
                  </div>
                  <div className={cardClass}>
                    <p className={strongClass}>Step 2: Confirm the export (at the airport)</p>
                    <ul className="mt-3 space-y-3 text-base leading-7">
                      <li className="flex gap-3">
                        <Bullet />
                        <span>
                          Getting paid early doesn&apos;t replace the airport step. When you leave, you
                          still have to complete the export check for those items, the same way as for
                          any other slip. See the{" "}
                          <a href="#incheon-airport" className={linkClass}>
                            airport steps
                          </a>
                          .
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
                <p>
                  If you do not use a downtown booth, you can complete the refund process at the
                  airport. According to the Korea Tourism Organization, airport and port refund
                  counters accept vouchers from different participating refund companies.
                </p>
              </div>

              <div className="space-y-4">
                <h2 id="incheon-airport" className={h2Class}>
                  Incheon Airport, step by step (T1 and T2)
                </h2>
                <p>Departure day has two separate jobs, in two different places:</p>
                <ol className="grid gap-3 md:grid-cols-2">
                  {departureStages.map((stage) => (
                    <li key={stage.stage} className={cardClass}>
                      <p className={strongClass}>{stage.stage}</p>
                      <dl className="mt-3 space-y-2 text-base leading-7">
                        <div>
                          <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--celadon)]">
                            Where
                          </dt>
                          <dd>{stage.where}</dd>
                        </div>
                        <div>
                          <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--celadon)]">
                            What happens
                          </dt>
                          <dd>{stage.what}</dd>
                        </div>
                      </dl>
                    </li>
                  ))}
                </ol>
                <p>
                  Airport and customs guides describe the order of kiosk scanning and airline check-in
                  slightly differently. Follow the current airport signs and staff instructions, and
                  never hand over a checked bag containing refund goods before the required checks are
                  complete.
                </p>
                <p>
                  If all your purchases received immediate refunds, you have no additional refund to
                  collect at the airport. Export conditions and any customs instructions still apply.
                  See{" "}
                  <a href="#immediate-refund" className={linkClass}>
                    above
                  </a>
                  .
                </p>

                <h3 className={`${h3Class} pt-4`}>If your refund items are in your carry-on</h3>
                <ol className="space-y-3">
                  <li className="flex gap-3">
                    <StepNumber value={1} />
                    <span>
                      <strong className={strongClass}>Check in</strong>{" "}at your airline counter and
                      get your boarding pass. Keep the refund items and any printed vouchers or refund
                      records accessible.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <StepNumber value={2} />
                    <span>
                      <strong className={strongClass}>
                        Use a tax refund kiosk in the departure hall
                      </strong>{" "}
                      (before security). Scan your passport and follow the on-screen steps. The kiosk
                      tells you whether customs needs to inspect your items.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <StepNumber value={3} />
                    <span>
                      <strong className={strongClass}>If it says inspection is needed,</strong>{" "}go to
                      the customs desk and show your passport, the items (unopened and unused), and the
                      relevant refund documentation.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <StepNumber value={4} />
                    <span>
                      <strong className={strongClass}>Go through security and immigration.</strong>
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <StepNumber value={5} />
                    <span>
                      <strong className={strongClass}>Collect your refund in the duty-free area</strong>{" "}
                      at a refund counter or kiosk. When you scan your passport, you&apos;re paid based
                      on what has already been approved. If the amount is large, or you&apos;d rather
                      not take cash, you can have it paid to your own card.
                    </span>
                  </li>
                </ol>

                <h3 className={`${h3Class} pt-4`}>Where to collect your refund (after immigration)</h3>
                <div className="grid gap-3 md:grid-cols-2">
                  {refundLocations.map((location) => (
                    <div key={location.terminal} className={cardClass}>
                      <p className={strongClass}>{location.terminal}</p>
                      <dl className="mt-3 space-y-2 text-base leading-7">
                        <div>
                          <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--celadon)]">
                            Staffed refund counter
                          </dt>
                          <dd>{location.counter}</dd>
                        </div>
                        <div>
                          <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--celadon)]">
                            Refund kiosks
                          </dt>
                          <dd>{location.kiosks}</dd>
                        </div>
                      </dl>
                    </div>
                  ))}
                </div>
                <p className="text-sm italic leading-7 md:text-base">
                  Source: Incheon International Airport. Locations and hours can change, so follow the
                  signs and ask staff if something doesn&apos;t match.
                </p>
                <p>
                  <strong className={strongClass}>Late-night or early-morning flight?</strong>{" "}The
                  staffed counters have set hours, but the kiosks run 24 hours.
                </p>
              </div>

              <div className="space-y-4">
                <h2 id="checked-baggage" className={h2Class}>
                  What if the items are in my checked baggage?
                </h2>
                <p>
                  Sometimes a carry-on isn&apos;t an option. Large skincare bottles, for example, may
                  run into liquid limits at security. Incheon Airport&apos;s guide for this case:
                </p>
                <ol className="space-y-3 rounded-[1.25rem] border border-[var(--border)] bg-[var(--surface)] p-4 md:p-5">
                  <li className="flex gap-3">
                    <StepNumber value={1} />
                    <span>
                      <strong className={strongClass}>At check-in, tell the airline staff</strong>{" "}
                      that your checked bag has tax refund items in it.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <StepNumber value={2} />
                    <span>
                      They&apos;ll{" "}
                      <strong className={strongClass}>tag the bag and hand it back to you</strong>.
                      Don&apos;t let it go down the belt yet.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <StepNumber value={3} />
                    <span>
                      <strong className={strongClass}>Use the tax refund kiosk</strong>{" "}in the
                      departure hall.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <StepNumber value={4} />
                    <span>
                      <strong className={strongClass}>If customs needs to inspect the items,</strong>{" "}
                      take the bag to the customs desk with your passport and refund documentation. Keep
                      the items unopened and unused.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <StepNumber value={5} />
                    <span>
                      <strong className={strongClass}>Put the bag on the oversized baggage conveyor</strong>{" "}
                      next to the customs desk.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <StepNumber value={6} />
                    <span>
                      <strong className={strongClass}>Go through security and immigration,</strong>{" "}
                      then collect your refund in the duty-free area.
                    </span>
                  </li>
                </ol>
                <p>
                  The one rule:{" "}
                  <strong className={strongClass}>
                    don&apos;t let a bag with refund items get checked before the kiosk and customs
                    step.
                  </strong>{" "}
                  Once it&apos;s gone, you can&apos;t show the items.
                </p>
                <p>
                  <strong className={strongClass}>How much extra time?</strong>{" "}There&apos;s no
                  official figure. You may make up to three extra stops before security (kiosk, customs
                  desk, oversized baggage belt), so arrive earlier than your airline&apos;s usual
                  recommendation.
                </p>
              </div>

              <div className="space-y-4">
                <h2 id="how-much" className={h2Class}>
                  How much will I actually get back?
                </h2>
                <p>
                  Don&apos;t expect exactly 10%. Korean price tags already include VAT, so the tax
                  inside the price you pay is about <strong className={strongClass}>1/11 of it</strong>
                  . Refund companies then take a processing fee, and that fee varies by company. Being
                  paid to a card or mobile payment can reduce the amount further.
                </p>
                <p>
                  Korea&apos;s tourism office says refunds usually come to{" "}
                  <strong className={strongClass}>about 5–8% of the purchase price</strong>, depending
                  on how much you spent, which refund company handled it, and how you&apos;re paid. Your
                  refund slip, the kiosk, or the counter will show your actual amount.
                </p>
              </div>

              <div className="space-y-4">
                <h2 id="hotels-and-cosmetic" className={h2Class}>
                  Hotels and cosmetic treatments: separate programs
                </h2>
                <p>
                  These aren&apos;t part of the shopping refund above. They have their own rules and
                  paperwork.
                </p>
                <ul className="space-y-3">
                  <li className="flex gap-3">
                    <Bullet />
                    <span>
                      <strong className={strongClass}>Hotel stays.</strong>{" "}Under the law in force in
                      December 2026, foreign tourists can get a VAT refund on stays of up to 30 nights at
                      hotels designated for this program. If it matters to you, ask the hotel whether it
                      takes part.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <Bullet />
                    <span>
                      <strong className={strongClass}>Cosmetic treatments.</strong>{" "}The special VAT
                      refund for cosmetic procedures covers only treatments received by{" "}
                      <strong className={strongClass}>December 31, 2025</strong>. Under the law in force
                      in December 2026, it doesn&apos;t apply to treatments in 2026.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="space-y-4">
                <h2 id="common-mistakes" className={h2Class}>
                  Common mistakes
                </h2>
                <ol className="space-y-3">
                  <li className="flex gap-3">
                    <StepNumber value={1} />
                    <span>
                      <strong className={strongClass}>
                        Checking a bag with refund items before the kiosk and customs step.
                      </strong>
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <StepNumber value={2} />
                    <span>
                      <strong className={strongClass}>Opening or using the items.</strong>{" "}Trying a new
                      serum on your last night counts as using it.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <StepNumber value={3} />
                    <span>
                      <strong className={strongClass}>Leaving without a valid refund record.</strong>{" "}A
                      normal store receipt alone is not a substitute for tax refund documentation.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <StepNumber value={4} />
                    <span>
                      <strong className={strongClass}>Forgetting your passport when shopping.</strong>{" "}
                      Stores need it to process the refund.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <StepNumber value={5} />
                    <span>
                      <strong className={strongClass}>
                        Getting a downtown refund and then skipping the airport step.
                      </strong>{" "}
                      The export check is still required.
                    </span>
                  </li>
                </ol>
              </div>

              <div className="space-y-4">
                <h2 id="checklist" className={h2Class}>
                  Before you leave Korea: checklist
                </h2>
                <ul className="space-y-3 rounded-[1.25rem] border border-[var(--border)] bg-[var(--surface)] p-4 md:p-5">
                  {checklist.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-[0.45em] h-4 w-4 shrink-0 rounded border-2 border-[var(--celadon)]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                  <li className="flex gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-[0.45em] h-4 w-4 shrink-0 rounded border-2 border-[var(--celadon)]"
                    />
                    <span>
                      Refund items in your carry-on, <strong className={strongClass}>or</strong>{" "}
                      you&apos;ll tell the airline staff they&apos;re in your checked bag
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-[0.45em] h-4 w-4 shrink-0 rounded border-2 border-[var(--celadon)]"
                    />
                    <span>Extra time for the kiosk and customs before security</span>
                  </li>
                </ul>
                <p>
                  <strong className={strongClass}>Mixed purchases?</strong>{" "}If some items received an
                  immediate refund while others were registered for a later refund, claim only the
                  later refunds. Keep the goods unused until the departure requirements have been
                  completed.
                </p>
              </div>

              <div className="space-y-4">
                <h2 id="related-guides" className={h2Class}>
                  Related HAEMIL guides
                </h2>
                <ul className="space-y-3">
                  <li className="flex gap-3">
                    <Bullet />
                    <span>
                      <Link href="/travel/what-to-do-in-myeongdong-first-time" className={linkClass}>
                        What to Do in Myeongdong
                      </Link>{" "}
                      — a shopping neighborhood guide for first-time visitors.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <Bullet />
                    <span>
                      <Link href="/travel/luggage-storage-in-seoul-first-time" className={linkClass}>
                        Luggage Storage in Seoul
                      </Link>{" "}
                      — practical options for managing bags before your departure.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="space-y-4">
                <h2 id="help" className={h2Class}>
                  If you need help
                </h2>
                <ul className="space-y-3">
                  <li className="flex gap-3">
                    <Bullet />
                    <span>
                      <strong className={strongClass}>1330 Korea Travel Helpline:</strong>{" "}+82-2-1330
                      (Korean, English, Japanese, Chinese, and more)
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <Bullet />
                    <span>
                      <strong className={strongClass}>Incheon Airport Customer Service:</strong>{" "}
                      1577-2600
                    </span>
                  </li>
                </ul>
              </div>

              <div className="space-y-4 border-t border-[var(--border)] pt-8">
                <h2 id="sources" className={`${anchorClass} text-xl font-semibold text-[var(--text)]`}>
                  Sources (checked December 4, 2026)
                </h2>
                <ul className="space-y-2 text-sm leading-7 md:text-base">
                  {officialSources.map((source) => (
                    <li key={source.href} className="flex gap-3">
                      <Bullet />
                      <a
                        href={source.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`${linkClass} break-words`}
                      >
                        {source.label}
                      </a>
                    </li>
                  ))}
                  <li className="flex gap-3">
                    <Bullet />
                    <span>
                      Korean law:{" "}
                      <a
                        href={lawSourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={linkClass}
                      >
                        Special Regulations on VAT and Individual Consumption Tax for Foreign Tourists
                      </a>{" "}
                      and the <em>Restriction of Special Taxation Act</em>{" "}(National Law Information
                      Center, law.go.kr)
                    </span>
                  </li>
                </ul>
                <p className="text-sm italic leading-7 md:text-base">
                  Rules, refund limits, and counter locations can change. If anything at the store or
                  airport differs from this guide, follow the staff and the posted signs.
                </p>
              </div>
            </div>
          </section>
        </section>
      </main>
    </>
  );
}
