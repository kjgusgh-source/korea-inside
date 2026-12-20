import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "../../../components/SiteHeader";
import JsonLd from "../../../components/JsonLd";

const siteUrl = "https://haemilkorea.com";
const path = "/kpop/bestie-love-options-2026-revival";
const pageUrl = `${siteUrl}${path}`;
const pageTitle =
  "BESTie's \"Love Options\": How a 2013 K-pop Song Won Music Bank in 2026";
// First published on haemilkorea.com: the Vercel Production deployment of
// PR #159 succeeded at this time (Korea time). Do not change it on later edits.
const publishedAt = "2026-12-20T19:18:29+09:00";
const publishedLabel = "December 20, 2026";
const pageDescription =
  "BESTie's 2013 song \"Love Options\" went viral in 2026, reunited the group, and topped Music Bank's K-Chart. Here's how it happened, with dates.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: path },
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

// Chart figures are kept with the dates they were reported. Facts were
// checked against the sources below on December 19-20, 2026.
const chartResults = [
  {
    chart: "Melon Top 100",
    result:
      "Entered the Top 10 for the first time on November 9, 2026 (No. 9). Reached No. 2 on December 4, 2026.",
  },
  {
    chart: "Billboard Global 200",
    result:
      "No. 145 on the chart dated November 21, 2026. This is Billboard's worldwide chart, not the US-only Hot 100.",
  },
  {
    chart: "Billboard Japan Heatseekers Songs",
    result: "No. 1 for a second straight week, as reported on November 19, 2026.",
  },
  {
    chart: "Circle Chart Global K-pop Chart",
    result: "No. 1 for the week of November 15–21, 2026.",
  },
];

const musicBankResults = [
  { rank: "1", song: "BESTie, “Love Options”", points: "4,348" },
  { rank: "2", song: "CORTIS, “REDRED”", points: "3,907" },
  { rank: "3", song: "ILLIT, “You're Under Arrest”", points: "3,343" },
];

const officialStage = {
  label:
    "KBS Kpop on YouTube: “Love Options” by BESTie, featuring Jun Hyun-moo, 2026 KBS Song Festival Global Festival",
  href: "https://www.youtube.com/watch?v=THJKxDbLYYw",
};

const relatedGuides = [
  { label: "What Does “Comeback” Mean in K-pop?", href: "/kpop/what-does-comeback-mean-in-kpop" },
  { label: "What Does “Debut” Mean in K-pop?", href: "/kpop/what-does-debut-mean-in-kpop" },
  { label: "Hearts2Hearts on HAEMIL", href: "/kpop/hearts2hearts" },
  { label: "What Is a Fancam?", href: "/kpop/what-is-a-fancam" },
];

const sources = [
  {
    label:
      "The Korea Times, “BESTie's ‘Love Options’ debuts on Billboard 13 years after release”",
    detail: "November 19, 2026",
    href: "https://www.koreatimes.co.kr/entertainment/k-pop/20261119/besties-love-options-debuts-on-billboard-13-years-after-release",
  },
  {
    label:
      "The Korea Times, “BESTie's belated resurgence: Why people are cheering for girl group in its 30s”",
    detail: "December 11, 2026",
    href: "https://www.koreatimes.co.kr/entertainment/20261211/besties-belated-resurgence-why-people-are-cheering-for-girl-group-in-its-30s",
  },
  {
    label:
      "Korea JoongAng Daily, “BESTie's ‘Love Options’ climbs to No. 5 on Melon after viral comeback”",
    detail: "November 16, 2026",
    href: "https://www.koreajoongangdaily.com/entertainment/besties-love-options-climbs-to-no-5-on-melon-after-viral-comeback/12974370",
  },
  {
    label: "Soompi, “BESTie Announces Reunion After 11 Years”",
    detail: "October 16, 2026",
    href: "https://www.soompi.com/article/1879056wpp/bestie-announces-reunion-after-11-years",
  },
  {
    label:
      "Sports Kyunghyang, report on BESTie's first full-group music show appearance in 11 years",
    detail: "October 29, 2026",
    href: "https://sports.khan.co.kr/en/article/202610291523007",
  },
  {
    label:
      "Sports Kyunghyang, “BESTie ‘Love Options’ surpasses 100 million views”",
    detail: "November 30, 2026; short-form and YouTube Music figures as of November 29",
    href: "https://sports.khan.co.kr/en/article/202611300901007/",
  },
  {
    label: "Topstar News, report on “Love Options” reaching No. 2 on Melon",
    detail: "December 4, 2026; in Korean",
    href: "https://www.topstarnews.net/news/articleView.html?idxno=16293301",
  },
  {
    label:
      "Soompi, “BESTie Takes 1st-Ever Music Show Win 13 Years After Debut On ‘Music Bank’”",
    detail: "December 18, 2026",
    href: "https://www.soompi.com/article/1898416wpp/bestie-takes-1st-ever-music-show-win-13-years-after-debut-on-music-bank",
  },
  {
    label:
      "Sports Kyunghyang, report on BESTie's first music show win on Music Bank",
    detail: "December 18, 2026",
    href: "https://sports.khan.co.kr/en/article/202612182058007/",
  },
  {
    label: "Dailian, report on BESTie's first music show win",
    detail: "December 19, 2026; in Korean",
    href: "https://www.dailian.co.kr/news/view/1729390/%E2%80%98%EC%97%B0%EC%95%A0-%EC%A1%B0%EA%B1%B4%E2%80%99-%EC%97%AD%EC%A3%BC%ED%96%89-%ED%86%B5%ED%96%88%EB%8B%A4-%EB%B2%A0%EC%8A%A4%ED%8B%B0-2026",
  },
  {
    label: "The Korea Times, report on Brave Girls' “Rollin'”",
    detail: "March 2, 2021",
    href: "https://www.koreatimes.co.kr/www/art/2021/03/732_304870.html",
  },
];

const externalClass =
  "font-medium text-[var(--accent)] underline underline-offset-4 hover:opacity-80";
const h2Class = "text-2xl font-semibold leading-tight md:text-3xl";

export default function BestieLoveOptions2026RevivalPage() {
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: pageTitle,
      description: pageDescription,
      url: pageUrl,
      datePublished: publishedAt,
      mainEntityOfPage: { "@type": "WebPage", "@id": pageUrl },
      author: { "@type": "Organization", name: "HAEMIL", url: siteUrl },
      publisher: { "@type": "Organization", name: "HAEMIL", url: siteUrl },
      inLanguage: "en",
      about: [
        { "@type": "Thing", name: "BESTie" },
        { "@type": "Thing", name: "Love Options" },
        { "@type": "Thing", name: "K-pop" },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
        { "@type": "ListItem", position: 2, name: "K-pop", item: `${siteUrl}/kpop` },
        {
          "@type": "ListItem",
          position: 3,
          name: "BESTie's “Love Options” in 2026",
          item: pageUrl,
        },
      ],
    },
  ];

  return (
    <>
      <JsonLd data={structuredData} />
      <main className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-7 px-5 py-6 md:gap-10 md:px-8 md:py-8">
          <SiteHeader />
          <article className="overflow-hidden rounded-[2rem] border border-[var(--border)] bg-[var(--surface)]">
            <header className="border-b border-[var(--border)] px-6 py-9 md:px-12 md:py-14">
              <Link href="/kpop" className="text-sm font-medium text-[var(--accent)] hover:underline">
                ← Back to K-pop
              </Link>
              <p className="mt-8 text-xs font-semibold uppercase tracking-[0.22em] text-[var(--gold)]">
                K-pop culture guide
              </p>
              <h1 className="mt-4 max-w-4xl text-4xl font-semibold leading-[1.12] tracking-tight md:text-6xl">
                BESTie&apos;s &ldquo;Love Options&rdquo;: How a 2013 K-pop Song Won Music Bank in 2026
              </h1>
              <p className="mt-5 text-sm text-[var(--muted)]">
                Published <time dateTime={publishedAt}>{publishedLabel}</time>
              </p>
            </header>

            <div className="mx-auto max-w-3xl space-y-11 px-6 py-9 text-base leading-8 md:mx-0 md:max-w-[62rem] md:px-12 md:py-12 md:text-lg md:leading-9">
              <section aria-label="Introduction" className="space-y-5">
                <p>
                  In late July 2026, a fan video paired a K-pop dance with an old song: BESTie&apos;s
                  &ldquo;Love Options,&rdquo; first released in October 2013.
                </p>
                <p>
                  Less than five months later, that same song ranked No. 1 on the K-Chart of KBS&apos;s{" "}
                  <em>Music Bank</em>. It was BESTie&apos;s first music show No. 1, thirteen years after
                  their debut.
                </p>
                <p>
                  In Korea, an old song climbing the charts again has a name. Here&apos;s how &ldquo;Love
                  Options&rdquo; got there, step by step.
                </p>
              </section>

              <section id="who-are-bestie" className="space-y-4 scroll-mt-24">
                <h2 className={h2Class}>Who are BESTie?</h2>
                <p>
                  BESTie is a four-member girl group: Hyeyeon, Uji, Dahye, and Haeryung. They debuted in
                  July 2013 with &ldquo;Pitapat.&rdquo; On October 17, 2013, they released &ldquo;Love
                  Options&rdquo; (<span lang="ko">연애의 조건</span>, roughly &ldquo;the conditions for
                  dating&rdquo;) as their second single. The song was written by Brave Brothers.
                </p>
                <p>
                  It didn&apos;t become a hit at the time. The group stopped promoting as a full team
                  after 2015 and disbanded in 2018, reportedly amid financial trouble at their agency.
                  After that, Hyeyeon became a trot singer, Uji moved into musical theater, Haeryung kept
                  acting, and Dahye continued as a solo singer.
                </p>
                <p>
                  The song itself is a playful checklist of what the singer wants in a boyfriend, set to
                  a sunny beat. In 2026, The Korea Times reported that the list&apos;s very high
                  standards became a tongue-in-cheek joke online. Critics quoted in the same piece said
                  the song now sounds like women setting their own terms for romance.
                </p>
              </section>

              <section id="hearts2hearts-fan-edit" className="space-y-4 scroll-mt-24">
                <h2 className={h2Class}>How a Hearts2Hearts fan edit brought it back</h2>
                <p>
                  The revival started with a fan video. In late July 2026, a YouTube user posted a
                  video that set the choreography of Hearts2Hearts&apos; &ldquo;Lemon Tang&rdquo; to
                  &ldquo;Love Options.&rdquo; The dance and the old song fit together surprisingly well.
                  The clip spread, and the song moved onto TikTok, Instagram Reels, and YouTube Shorts
                  through dance clips and memes.
                </p>
                <p>
                  People who heard a few seconds in a short video went looking for the full track. On
                  August 27, 2026, &ldquo;Love Options&rdquo; entered the daily chart of Melon, one of
                  Korea&apos;s major music streaming services.
                </p>
                <p>
                  As of November 29, 2026, about 3.2 million TikTok videos had used the song, and it had
                  passed 100 million cumulative streams on YouTube Music.
                </p>
              </section>

              <section id="reunion" className="space-y-4 scroll-mt-24">
                <h2 className={h2Class}>The reunion and the return to music shows</h2>
                <p>
                  On October 16, 2026, the members shared a video of the four of them dancing to
                  &ldquo;Love Options&rdquo; and announced that BESTie was reuniting. The Korea Times
                  dated the reunion announcement to October 17, exactly 13 years after the song&apos;s
                  release.
                </p>
                <p>
                  On October 31, BESTie performed &ldquo;Love Options&rdquo; on MBC&apos;s{" "}
                  <em>Show! Music Core</em>. It was their first music show stage as a full group in
                  about 11 years. They went on to perform it on other music shows, including KBS&apos;s{" "}
                  <em>Music Bank</em> in November.
                </p>
                <p>
                  The song also sounds different coming from them now. In comments reported by The
                  Korea Times, Dahye said &ldquo;Love Options&rdquo; felt a little childish to her at
                  first, and that singing it at an older age gives it a more confident feel. Music critic
                  Kim Do-heon, quoted in the same article, said the members&apos; age lets them express
                  the song more naturally than they could in their 20s.
                </p>
                <p>BESTie also has a fan meeting scheduled in Macau on December 27, 2026.</p>
              </section>

              <section id="charts" className="space-y-4 scroll-mt-24">
                <h2 className={h2Class}>Billboard and other charts</h2>
                <p>The revival also showed up well beyond Korea.</p>
                <ul className="list-disc space-y-3 pl-6">
                  {chartResults.map((item) => (
                    <li key={item.chart}>
                      <strong>{item.chart}:</strong> {item.result}
                    </li>
                  ))}
                </ul>
              </section>

              <section id="music-bank" className="space-y-4 scroll-mt-24">
                <h2 className={h2Class}>Music Bank, December 18: the first No. 1</h2>
                <p>This part is easy to get wrong, so here are the exact details.</p>
                <p>
                  KBS2&apos;s <em>Music Bank</em>{" "}didn&apos;t air on Friday, December 18, 2026. Instead,
                  KBS posted that week&apos;s K-Chart on the show&apos;s official website. &ldquo;Love
                  Options&rdquo; ranked No. 1 for the chart period of December 7–13.
                </p>
                <div className="overflow-x-auto rounded-2xl border border-[var(--border)]">
                  <table className="w-full text-left text-sm md:text-base">
                    <caption className="sr-only">
                      Music Bank K-Chart, chart period December 7–13, 2026
                    </caption>
                    <thead className="bg-[var(--card)]">
                      <tr>
                        <th scope="col" className="px-3 py-3 font-semibold md:px-4">Rank</th>
                        <th scope="col" className="px-3 py-3 font-semibold md:px-4">Song</th>
                        <th scope="col" className="px-3 py-3 font-semibold md:px-4">Points</th>
                      </tr>
                    </thead>
                    <tbody>
                      {musicBankResults.map((row) => (
                        <tr key={row.rank} className="border-t border-[var(--border)]">
                          <td className="px-3 py-3 md:px-4">{row.rank}</td>
                          <td className="px-3 py-3 md:px-4">{row.song}</td>
                          <td className="px-3 py-3 md:px-4">{row.points}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p>
                  There was no broadcast that day, so there was no on-air winner announcement and no
                  winner&apos;s encore stage. It was a chart result posted online. Korean media
                  reported it as BESTie&apos;s first music show No. 1, thirteen years after their debut.
                </p>
                <p>
                  On the same day, BESTie performed at the 2026 KBS Song Festival Global Festival at KBS
                  Arena in Seoul. That was a separate year-end event, not a <em>Music Bank</em> episode.
                  KBS posted that stage on its official K-pop YouTube channel; the link is at the end of
                  this article.
                </p>
                <p>
                  If you&apos;re new to music shows, our{" "}
                  <Link href="/kpop/what-is-a-music-show-in-kpop" className={externalClass}>
                    K-pop music show guide
                  </Link>{" "}
                  explains how these weekly charts work and why a group&apos;s first win means so much.
                </p>
              </section>

              <section id="yeokjuhaeng" className="space-y-4 scroll-mt-24">
                <h2 className={h2Class}>
                  What &ldquo;yeokjuhaeng&rdquo; means, and how BESTie&apos;s story compares
                </h2>
                <p>
                  Koreans call this kind of comeback{" "}
                  <strong>
                    <span lang="ko">역주행</span> (yeokjuhaeng)
                  </strong>
                  , literally &ldquo;running backward&rdquo;: an old song climbing the charts long after
                  its release. The best-known recent example is Brave Girls&apos; &ldquo;Rollin&apos;.&rdquo;
                  It surged on Korean charts in 2021, about four years after its release, after a
                  YouTube video compiling viewers&apos; comments on the group&apos;s old performances
                  went viral. BESTie&apos;s revival started differently. It came from a fan dance edit
                  that paired another group&apos;s choreography with the song, spread as a short-form
                  trend, and only then brought the disbanded group back together.
                </p>
                <p>
                  BESTie&apos;s members are now in their 30s, and much of the Korean coverage, including
                  The Korea Times, has focused on why people are cheering for them this time around.
                </p>
              </section>

              <section id="listen" className="space-y-4 border-t border-[var(--border)] pt-9 scroll-mt-24">
                <h2 className={h2Class}>Listen and learn more</h2>
                <p>
                  Listen to &ldquo;Love Options&rdquo; on official streaming services, and watch the
                  stages on the broadcasters&apos; and artists&apos; official channels.
                </p>
                <p>
                  <a href={officialStage.href} target="_blank" rel="noopener noreferrer" className={externalClass}>
                    {officialStage.label}
                  </a>
                </p>
              </section>

              <section aria-labelledby="related-guides" className="space-y-4 border-t border-[var(--border)] pt-9">
                <h2 id="related-guides" className="text-2xl font-semibold md:text-3xl">Keep exploring HAEMIL</h2>
                <div className="grid gap-3 sm:grid-cols-2">
                  {relatedGuides.map((guide) => (
                    <Link key={guide.href} href={guide.href}
                      className="rounded-2xl border border-[var(--border)] bg-[var(--card)] px-4 py-3 font-medium transition hover:border-[var(--accent)] hover:text-[var(--accent)]">
                      {guide.label} →
                    </Link>
                  ))}
                </div>
              </section>

              <section aria-labelledby="sources" className="space-y-4 border-t border-[var(--border)] pt-9">
                <h2 id="sources" className="text-2xl font-semibold md:text-3xl">Sources</h2>
                <ul className="list-disc space-y-2 pl-6 text-sm leading-7 text-[var(--muted)] md:text-base">
                  {sources.map((source) => (
                    <li key={source.href}>
                      <a href={source.href} target="_blank" rel="noopener noreferrer" className={externalClass}>
                        {source.label}
                      </a>
                      {` — ${source.detail}`}
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </article>
        </div>
      </main>
    </>
  );
}
