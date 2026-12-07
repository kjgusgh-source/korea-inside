import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "../../../components/SiteHeader";
import JsonLd from "../../../components/JsonLd";
import TermBadge from "../../../components/TermBadge";

const siteUrl = "https://haemilkorea.com";
const pageUrl = `${siteUrl}/kpop/what-is-a-photocard`;

const pageTitle = "What Is a Photocard (PC) in K-pop? | PC, POB & Photocard Meaning";
const pageDescription =
  "PC, POB, and “poca” all show up when you open your first K-pop album — here is what a photocard actually is and how the terms differ.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: "/kpop/what-is-a-photocard",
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

export default function WhatIsAPhotocardPage() {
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
          name: "K-pop photocard",
        },
        {
          "@type": "Thing",
          name: "Pre-order benefit",
        },
        {
          "@type": "Thing",
          name: "K-pop",
        },
        {
          "@type": "Thing",
          name: "Korean fan culture",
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
          name: "K-pop",
          item: `${siteUrl}/kpop`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "What is a photocard?",
          item: pageUrl,
        },
      ],
    },
  ];

  return (
    <>
      <JsonLd data={structuredData} />

      <main className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 py-6 md:px-8 md:py-8">
          <SiteHeader />

          <article className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-6 md:p-10">
            <Link
              href="/kpop"
              className="mb-6 inline-flex text-sm font-semibold text-[var(--accent)]"
            >
              ← Back to K-pop
            </Link>

            <div className="flex items-center gap-3">
              <TermBadge term="photocard" className="h-11 w-11 flex-none" />
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[var(--gold)]">
                K-pop starter guide
              </p>
            </div>

            <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
              What is a photocard in K-pop?
            </h1>

            <p className="mt-6 max-w-3xl text-base leading-8 text-[var(--muted)] md:text-lg">
              If you just opened your first K-pop album and found a small
              printed photo of one member tucked inside, you already met a
              photocard. Fans call it a PC, or 포카 (poca) when they are
              writing in Korean fan chatter. The confusing part is not the
              card itself — it is figuring out where all the other cards
              come from: pre-order benefits, lucky draws, event cards, and the
              trading market. This guide walks through each one, plus what to
              check before you trade.
            </p>

            <div className="mt-8 grid gap-4 md:grid-cols-3">
              <div className="rounded-[1.5rem] border border-[var(--border)] bg-[var(--card)] p-5">
                <p className="text-sm font-semibold text-[var(--gold)]">
                  Korean word
                </p>
                <p className="mt-2 text-2xl font-semibold">포토카드</p>
                <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                  potokadeu — a small printed photo of one member,
                  usually close to credit-card size.
                </p>
              </div>

              <div className="rounded-[1.5rem] border border-[var(--border)] bg-[var(--card)] p-5">
                <p className="text-sm font-semibold text-[var(--gold)]">
                  In K-pop
                </p>
                <p className="mt-2 text-2xl font-semibold">A random pull</p>
                <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                  You do not pick which member you get — the card is
                  sealed inside the album before you buy it.
                </p>
              </div>

              <div className="rounded-[1.5rem] border border-[var(--border)] bg-[var(--card)] p-5">
                <p className="text-sm font-semibold text-[var(--gold)]">
                  Not the same thing
                </p>
                <p className="mt-2 text-2xl font-semibold">POB</p>
                <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                  A separate, store-exclusive bonus you only get by
                  pre-ordering from a specific seller.
                </p>
              </div>
            </div>
          </article>

          <section className="grid gap-6 md:grid-cols-[1fr_1fr]">
            <div className="rounded-[2rem] border border-[var(--border)] bg-[var(--card)] p-6 md:p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[var(--gold)]">
                What&apos;s actually inside the album
              </p>

              <h2 className="mt-3 text-3xl font-semibold">
                One small card, randomly assigned.
              </h2>

              <p className="mt-5 text-base leading-8 text-[var(--muted)]">
                A photocard is a small printed photo of one member from the
                group, usually close to the size of a credit card, though the
                exact size can differ by product. It comes
                packaged inside the album, and which member you get is left
                to chance — the card is sealed in before the album ever
                reaches a store shelf or warehouse.
              </p>

              <p className="mt-4 text-base leading-8 text-[var(--muted)]">
                That randomness is the whole reason photocards became a thing
                fans talk about. Two people can buy the identical album on
                the identical day and walk away with completely different
                members. For a new fan, that is often the first moment
                K-pop&apos;s collecting culture becomes real instead of
                theoretical.
              </p>

              <p className="mt-4 text-base leading-8 text-[var(--muted)]">
                Before you buy, check the store page for what is actually
                inside: which version you are getting, how many cards come with
                it, and whether they are random. It helps to decide in advance
                how many copies you are comfortable buying for one card. In a
                Korea Consumer Agency study published in 2023 (survey conducted
                in 2022), the 194 respondents whose albums came with random
                items said they had bought the same album 4.1 times on average
                to get the item they wanted — and if the card you want is your{" "}
                <Link
                  href="/kpop/what-does-bias-mean"
                  className="font-semibold text-[var(--text)] underline decoration-[var(--accent)] decoration-2 underline-offset-4"
                >
                  bias
                </Link>
                , it is easy to keep going.
              </p>
            </div>

            <div className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-6 md:p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[var(--gold)]">
                Where the confusion starts
              </p>

              <ul className="mt-5 space-y-4 text-base leading-8 text-[var(--muted)]">
                <li>
                  <span className="font-semibold text-[var(--text)]">
                    PC:
                  </span>{" "}
                  the general fan shorthand for any member photocard,
                  wherever it came from.
                </li>
                <li>
                  <span className="font-semibold text-[var(--text)]">
                    포카 (poca):
                  </span>{" "}
                  the Korean fandom&apos;s own short form of 포토카드 —
                  fan slang, not an official term a label prints anywhere.
                </li>
                <li>
                  <span className="font-semibold text-[var(--text)]">
                    POB:
                  </span>{" "}
                  short for pre-order benefit, a different kind of bonus tied
                  to when and where you order, not to the album itself.
                </li>
                <li>
                  <span className="font-semibold text-[var(--text)]">
                    Album inclusion:
                  </span>{" "}
                  a card that comes inside the album itself. The album or store
                  page usually lists how many cards are inside and whether they
                  are random.
                </li>
                <li>
                  <span className="font-semibold text-[var(--text)]">
                    미공개 포토카드 (unreleased photocard):
                  </span>{" "}
                  a phrase Korean store listings use for store-exclusive cards
                  with photos that are not in the regular album.
                </li>
                <li>
                  <span className="font-semibold text-[var(--text)]">
                    LD (lucky draw):
                  </span>{" "}
                  a store event where buying an album gives you a draw for an
                  extra card. The cards are limited.
                </li>
                <li>
                  <span className="font-semibold text-[var(--text)]">
                    RANDOM vs. SET:
                  </span>{" "}
                  on store pages, RANDOM usually means you get one version or
                  card picked at random; SET means you get every version
                  listed.
                </li>
                <li>
                  <span className="font-semibold text-[var(--text)]">
                    WTS / WTB / WTT:
                  </span>{" "}
                  want to sell, want to buy, want to trade — abbreviations fans
                  use in trading posts.
                </li>
                <li>
                  <span className="font-semibold text-[var(--text)]">
                    Why it matters:
                  </span>{" "}
                  mixing these up is the easiest way to order the wrong thing
                  as a first-time buyer.
                </li>
              </ul>
            </div>
          </section>

          <section className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-6 md:p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[var(--gold)]">
              The other card people mean
            </p>

            <h2 className="mt-3 text-3xl font-semibold">
              A POB is not a regular photocard — it is a store&apos;s
              own bonus.
            </h2>

            <p className="mt-5 max-w-3xl text-base leading-8 text-[var(--muted)]">
              A pre-order benefit, or POB, is an extra item a specific
              retailer creates for people who order during the pre-order
              window — often a photocard, but sometimes a poster,
              sticker, or postcard instead. Each store generally designs its
              own version, so ordering the same album from two different
              sellers can get you two different POB items.
            </p>

            <p className="mt-4 max-w-3xl text-base leading-8 text-[var(--muted)]">
              The conditions are different for each store and each event, so
              read the notice before you order. A store might give one card
              per album, one random card out of several designs, or cards only
              while supplies last or only with the first pressing. Once that
              window or that stock is gone, the store usually cannot give you
              that version anymore — which is why fans who missed it end up
              looking for it secondhand.
            </p>
          </section>

          <section className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-6 md:p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[var(--gold)]">
              Two more kinds of cards
            </p>

            <h2 className="mt-3 text-3xl font-semibold">
              Lucky draws and fan event cards
            </h2>

            <p className="mt-5 max-w-3xl text-base leading-8 text-[var(--muted)]">
              <span className="font-semibold text-[var(--text)]">
                Lucky draws.
              </span>{" "}
              Some record stores run lucky draw events around a release:
              buying an album at that store gives you a draw for an extra card,
              often one you cannot get from other stores. Quantities are
              limited, so check the store&apos;s event page for how many draws
              you get per album and when it ends.
            </p>

            <p className="mt-4 max-w-3xl text-base leading-8 text-[var(--muted)]">
              <span className="font-semibold text-[var(--text)]">
                Event cards.
              </span>{" "}
              Some cards only go to people who take part in fan events, such
              as fansign raffles, so they are among the hardest to find later.
            </p>

            <p className="mt-4 max-w-3xl text-base leading-8 text-[var(--muted)]">
              The cards you might pick up at a{" "}
              <Link
                href="/kpop/kpop-birthday-cafes-korea"
                className="font-semibold text-[var(--text)] underline decoration-[var(--accent)] decoration-2 underline-offset-4"
              >
                fan-run birthday café
              </Link>{" "}
              are something else again — they come with the café event, not
              with an album.
            </p>
          </section>

          <section className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-6 md:p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[var(--gold)]">
              Getting the card you want
            </p>

            <h2 className="mt-3 text-3xl font-semibold">
              Album, POB, lucky draw — or a trade
            </h2>

            <ol className="mt-5 max-w-3xl list-decimal space-y-4 pl-6 text-base leading-8 text-[var(--muted)]">
              <li>
                <span className="font-semibold text-[var(--text)]">
                  Buy the album and accept the random part.
                </span>{" "}
                Check the store page first, as above.
              </li>
              <li>
                <span className="font-semibold text-[var(--text)]">
                  For a specific POB, order from that store and read its
                  notice.
                </span>{" "}
                Pre-orders open before a{" "}
                <Link
                  href="/kpop/what-does-comeback-mean-in-kpop"
                  className="font-semibold text-[var(--text)] underline decoration-[var(--accent)] decoration-2 underline-offset-4"
                >
                  comeback
                </Link>{" "}
                release. Some shops post notices in English — Weverse Shop,
                for example, lists pre-order gifts in its notices.
              </li>
              <li>
                <span className="font-semibold text-[var(--text)]">
                  For a lucky draw, check the event page
                </span>{" "}
                for the number of draws per album and the end date.
              </li>
              <li>
                <span className="font-semibold text-[var(--text)]">
                  If you missed all of that, trading is the realistic option.
                </span>{" "}
                Read the next section before you pay anyone.
              </li>
            </ol>
          </section>

          <section className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-6 md:p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[var(--gold)]">
              Before you buy or trade secondhand
            </p>

            <h2 className="mt-3 text-3xl font-semibold">
              Trading safely: fakes and scams
            </h2>

            <p className="mt-5 max-w-3xl text-base leading-8 text-[var(--muted)]">
              There is no easy way to prove a card is real. Official
              photocards generally do not carry a hologram or authenticity
              mark, so a good copy can be hard to spot in a photo.
            </p>

            <p className="mt-4 max-w-3xl text-base leading-8 text-[var(--muted)]">
              Fakes turn up in large numbers. Korea Customs caught more than
              1.2 million counterfeit photocards between 2023 and August 2025,
              according to customs data released by a National Assembly member
              and reported by Korea JoongAng Daily (October 2025). Separately,
              in an April 2025 raid announced that September, trademark police
              seized about 19,000 counterfeit K-pop goods, including
              photocards, from a supplier accused of selling to shops in
              Myeongdong (Yonhap News).
            </p>

            <p className="mt-4 max-w-3xl text-base leading-8 text-[var(--muted)]">
              Scams happen too, and overseas fans are not left out. In one case
              reported by The Hankyoreh (January 2023), police in Seoul referred
              a man to prosecutors for taking nearly 300 million won from people
              who paid for &ldquo;unreleased&rdquo; photocards he never sent;
              22 of the 49 victims were foreigners. The same report noted that
              fans living abroad can struggle to report a scam to Korean police
              without someone in Korea to help and proof of payment.
            </p>

            <p className="mt-4 max-w-3xl text-base leading-8 text-[var(--muted)]">
              A few checks help:
            </p>

            <ul className="mt-3 max-w-3xl list-disc space-y-3 pl-6 text-base leading-8 text-[var(--muted)]">
              <li>
                Ask the seller for a photo of the card next to a note with your
                username and the date.
              </li>
              <li>
                When trading in Korea, look up the seller&apos;s phone or
                account number in a fraud-report database before sending
                money.
              </li>
              <li>
                Be careful about paying a stranger in full upfront, and keep
                records of every payment and message.
              </li>
            </ul>
          </section>

          <section className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-6 md:p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[var(--gold)]">
              Why some cards trade for more than they cost
            </p>

            <h2 className="mt-3 text-3xl font-semibold">
              Scarcity, not the card itself, drives the price.
            </h2>

            <p className="mt-5 max-w-3xl text-base leading-8 text-[var(--muted)]">
              Once a POB window closes or an album stops being reprinted, the
              cards that came with it do not become available again through
              official channels. Combine that with the random-pull system for
              regular photocards, and a small paper card can end up being the
              only reason some fans track down a specific old album years
              later.
            </p>

            <p className="mt-4 max-w-3xl text-base leading-8 text-[var(--muted)]">
              That is the honest explanation for why popular cards sometimes
              get traded or resold above their original cost — it comes
              down to how limited a specific member, era, or store-exclusive
              version turned out to be, not a fixed value printed anywhere.
              Exact prices vary too widely by group, member, and moment to
              treat any single number as a rule.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/kpop/glossary"
                className="rounded-full border border-[var(--border)] bg-[var(--card)] px-5 py-3 text-sm font-semibold text-[var(--text)] transition hover:-translate-y-0.5 hover:shadow-md"
              >
                Open K-pop glossary →
              </Link>
            </div>
          </section>

          <section className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-6 md:p-8">
            <h2 className="text-2xl font-semibold">
              Sources &amp; further reading
            </h2>

            <ul className="mt-4 max-w-3xl list-disc space-y-2 pl-6 text-sm leading-7 text-[var(--muted)]">
              <li>
                <a
                  href="https://clik.nanet.go.kr/clikr-collection/policyinfo/207/1037/2023/CLIKC7288010907822154_attach_1.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4"
                >
                  Korea Consumer Agency, 2023 report on fandom marketing
                  consumer issues (팬덤 마케팅 소비자문제 실태조사)
                </a>
                , via the National Assembly Library (in Korean)
              </li>
              <li>
                <a
                  href="https://www.koreajoongangdaily.com/business/the-k-pop-photo-card-frenzy-comes-with-a-catch-heres-how-not-to-get-scammed/11174241"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4"
                >
                  {
                    "Korea JoongAng Daily, “The K-pop photo card frenzy comes with a catch. Here's how not to get scammed.”"
                  }
                </a>
                , October 15, 2025
              </li>
              <li>
                <a
                  href="https://www.yna.co.kr/view/AKR20250923147900005"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4"
                >
                  Yonhap News, report on counterfeit K-pop goods seized by
                  trademark police
                </a>
                , September 2025 (in Korean)
              </li>
              <li>
                <a
                  href="https://www.hani.co.kr/arti/society/society_general/1075210.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4"
                >
                  The Hankyoreh, report on photocard fraud involving overseas
                  fans
                </a>
                , January 11, 2023 (in Korean)
              </li>
              <li>
                <a
                  href="https://kbthink.com/fraud/photo-card.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4"
                >
                  KB Think, guide to photocard trading fraud
                </a>
                {" "}
                (in Korean)
              </li>
            </ul>
          </section>

          <section className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-6 md:p-8">
            <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[var(--gold)]">
                  Keep exploring
                </p>

                <h2 className="mt-3 text-3xl font-semibold">
                  Related K-pop guides
                </h2>
              </div>

              <Link
                href="/kpop"
                className="text-sm font-semibold text-[var(--accent)] transition hover:opacity-80"
              >
                See all K-pop →
              </Link>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <Link
                href="/kpop/what-is-a-fancam"
                className="group rounded-[1.5rem] border border-[var(--border)] bg-[var(--card)] p-5 transition hover:-translate-y-1 hover:shadow-md"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--gold)]">
                  K-pop starter guide
                </p>

                <h3 className="mt-3 text-xl font-semibold text-[var(--text)]">
                  What is a fancam in K-pop?
                </h3>

                <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
                  Another fan word that trips up new listeners — what a
                  fancam actually shows and why fans watch it.
                </p>

                <p className="mt-4 text-sm font-semibold text-[var(--accent)]">
                  Read guide →
                </p>
              </Link>

              <Link
                href="/kpop/what-is-aegyo"
                className="group rounded-[1.5rem] border border-[var(--border)] bg-[var(--card)] p-5 transition hover:-translate-y-1 hover:shadow-md"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--gold)]">
                  K-pop guide
                </p>

                <h3 className="mt-3 text-xl font-semibold text-[var(--text)]">
                  What is aegyo in K-pop?
                </h3>

                <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
                  A friendly guide to another word that shows up constantly
                  in K-pop fan spaces — and why it means more than
                  “acting cute.”
                </p>

                <p className="mt-4 text-sm font-semibold text-[var(--accent)]">
                  Read guide →
                </p>
              </Link>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
