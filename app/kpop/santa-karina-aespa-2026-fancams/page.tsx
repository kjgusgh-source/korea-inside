import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "../../../components/SiteHeader";
import JsonLd from "../../../components/JsonLd";
import YouTubeEmbed from "../../../components/YouTubeEmbed";

const siteUrl = "https://haemilkorea.com";
const path = "/kpop/santa-karina-aespa-2026-fancams";
const pageUrl = `${siteUrl}${path}`;
const pageTitle =
  "Why Santa Karina Went Viral: aespa's 2026 Christmas Fancams Explained";
// First published on haemilkorea.com: the Vercel Production deployment of
// PR #161 succeeded at this time (Korea time). Do not change it on later edits.
const publishedAt = "2026-12-21T14:44:00+09:00";
const publishedLabel = "December 21, 2026";
const pageDescription =
  "Karina's Santa outfit at aespa's sixth-anniversary fan meeting set off a wave of fancams. Here's what happened, what's confirmed, and how fancam culture works.";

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

// Official aespa videos only. Fan-shot fancams are not embedded or linked.
// Both videos were checked to play in an embedded player on December 21, 2026.
const mainVideo = {
  youtubeId: "ULpl_xBEBu0",
  title: "aespa “Santa Baby” at the 2026 aespa FAN MEETING “MY 보고싶다 ae가”",
};

const challengeShort = {
  youtubeId: "sctqVfbc9yk",
  title: "aespa Santa-outfit challenge Short, November 29, 2026",
};

const followUps = [
  {
    date: "November 13",
    text: "a special “Santa Baby” single featuring Eartha Kitt’s original vocals",
  },
  {
    date: "November 29",
    text: "a short Santa-outfit challenge video on YouTube (below)",
  },
  {
    date: "December 5",
    text: "a “KISS N TELL” challenge Short with Karina and Ningning, both in red Santa outfits",
  },
  {
    date: "December 9",
    text: "a clip on aespa’s Instagram of Karina singing “Santa Baby” in a pink Santa outfit",
  },
  {
    date: "December 17",
    text: "the fan meeting “Santa Baby” stage video above",
  },
];

const relatedGuides = [
  { label: "Karina Member Guide", href: "/kpop/aespa/karina" },
  { label: "aespa on HAEMIL", href: "/kpop/aespa" },
  { label: "What Is a Fancam?", href: "/kpop/what-is-a-fancam" },
  { label: "What Is a Close-up Fancam?", href: "/kpop/what-is-close-up-fancam-in-kpop" },
  {
    label: "BESTie’s “Love Options”: How a 2013 K-pop Song Won Music Bank in 2026",
    href: "/kpop/bestie-love-options-2026-revival",
  },
];

const sources = [
  {
    label: "aespa official Weverse notice, 2026 aespa FAN MEETING “MY 보고싶다 ae가”",
    detail: "October 22, 2026; in Korean; the full notice may require a Weverse login",
    href: "https://weverse.io/aespa/notice/40306",
  },
  {
    label: "aespa on YouTube, “Santa Baby” @ 2026 aespa FAN MEETING",
    detail: "December 17, 2026",
    href: "https://www.youtube.com/watch?v=ULpl_xBEBu0",
  },
  {
    label: "aespa on YouTube, Santa-outfit challenge Short",
    detail: "November 29, 2026",
    href: "https://www.youtube.com/watch?v=sctqVfbc9yk",
  },
  {
    label: "The Korea Herald, “Karina’s Santa look reveals more than skin”",
    detail: "December 9, 2026",
    href: "https://www.koreaherald.com/article/10964068",
  },
  {
    label:
      "Star News, “From the buzz around Santa Karina to Winter… aespa’s MY Fan Meeting, a ‘Success’ After 3 Years”",
    detail: "November 30, 2026",
    href: "https://www.starnewskorea.com/en/star/2026/11/30/2026113010211781867",
  },
  {
    label: "OSEN, report on Karina’s Santa looks on both days",
    detail: "November 30, 2026; in Korean",
    href: "https://www.osen.co.kr/article/G1112916958",
  },
  {
    label: "Topstar News, “aespa Turn Into ‘Santa Girls’ at 6th-Anniversary Fan Meeting”",
    detail: "November 30, 2026",
    href: "https://global.topstarnews.net/en/articleView.html?idxno=16289891",
  },
  {
    label: "Ilgan Sports, report on filming at the fan meeting",
    detail: "November 29, 2026; in Korean",
    href: "https://isplus.com/article/view/isp202611290033",
  },
  {
    label: "Seoul Shinmun, report on the “Santa Karina” meme and the dress",
    detail: "December 8, 2026; in Korean",
    href: "https://m.seoul.co.kr/news/life/2026/12/08/20261208500103",
  },
  {
    label: "Sports Kyunghyang, report on the KATHY Atelier dress and preorders",
    detail: "November 30, 2026",
    href: "https://sports.khan.co.kr/en/article/202611301136007",
  },
  {
    label: "Sports Kyunghyang, report on the “Santa Baby” release",
    detail: "November 13, 2026",
    href: "https://sports.khan.co.kr/en/article/202611130944007",
  },
  {
    label: "Sports Kyunghyang, report on the KISS N TELL challenge Short",
    detail: "December 5, 2026",
    href: "https://sports.khan.co.kr/en/article/202612051725007",
  },
  {
    label: "bnt News, report on Karina’s pink Santa “Santa Baby” clip",
    detail: "December 10, 2026; in Korean",
    href: "https://www.bntnews.co.kr/article/view/bnt202612100253",
  },
];

const externalClass =
  "font-medium text-[var(--accent)] underline underline-offset-4 hover:opacity-80";
const h2Class = "text-2xl font-semibold leading-tight md:text-3xl";
const captionClass = "mt-3 text-sm leading-6 text-[var(--muted)]";

export default function SantaKarinaAespa2026FancamsPage() {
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
        { "@type": "Thing", name: "Karina" },
        { "@type": "Thing", name: "aespa" },
        { "@type": "Thing", name: "K-pop fancams" },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
        { "@type": "ListItem", position: 2, name: "K-pop", item: `${siteUrl}/kpop` },
        { "@type": "ListItem", position: 3, name: "Santa Karina and aespa’s 2026 Christmas fancams", item: pageUrl },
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
                Why Santa Karina Went Viral: aespa&apos;s 2026 Christmas Fancams Explained
              </h1>
              <p className="mt-5 text-sm text-[var(--muted)]">
                Published <time dateTime={publishedAt}>{publishedLabel}</time>
              </p>
            </header>

            <div className="mx-auto max-w-3xl space-y-11 px-6 py-9 text-base leading-8 md:mx-0 md:max-w-[62rem] md:px-12 md:py-12 md:text-lg md:leading-9">
              <section aria-label="Introduction" className="space-y-5">
                <p>
                  Christmas came early for aespa fans this year. At the group&apos;s sixth-anniversary
                  fan meeting in late November, Karina came on stage in a red velvet dress trimmed with
                  white fur. Fan videos of that moment spread fast, and Korean fans gave her a new
                  nickname: Santa Karina.
                </p>
                <p>
                  Here&apos;s how it happened, what is actually confirmed, and what the moment says
                  about K-pop fancam culture.
                </p>
              </section>

              <section id="watch" className="space-y-4 scroll-mt-24">
                <h2 className={h2Class}>Watch: &ldquo;Santa Baby&rdquo; at the fan meeting</h2>
                <YouTubeEmbed youtubeId={mainVideo.youtubeId} title={mainVideo.title} />
                <p className={captionClass}>
                  aespa&apos;s &ldquo;Santa Baby&rdquo; stage from the November 2026 fan meeting,
                  posted on the group&apos;s official YouTube channel on December 17, 2026.
                </p>
              </section>

              <section id="fan-meeting" className="space-y-4 scroll-mt-24">
                <h2 className={h2Class}>The fan meeting</h2>
                <p>
                  &ldquo;<span lang="ko">MY 보고싶다 ae가</span>,&rdquo; aespa&apos;s 2026 fan
                  meeting, was held at Korea University&apos;s Hwajeong Gymnasium in Seoul on November
                  28 at 6 p.m. and November 29 at 4 p.m. It celebrated the group&apos;s sixth debut
                  anniversary and was their first fan meeting in Korea in about three years, since
                  &ldquo;MY DRAMA&rdquo; in 2023.
                </p>
                <p>
                  The setlist mixed aespa songs with Christmas songs such as &ldquo;Jingle Bell
                  Rock&rdquo; and &ldquo;Santa Baby.&rdquo; On the first day, Karina paired the red
                  dress with a bunny-ear headband. On the second, she added a Santa hat and wore her
                  hair in low twin tails.
                </p>
              </section>

              <section id="how-it-spread" className="space-y-4 scroll-mt-24">
                <h2 className={h2Class}>How the fancams spread</h2>
                <p>
                  The clips that went viral weren&apos;t official videos. They were fancams filmed by
                  people in the audience. The Korea Herald reported on December 9 that one of them had
                  passed 9.5 million views on YouTube within 24 hours of being uploaded.
                </p>
                <p>
                  The jokes spread almost as fast as the footage. Korean users started a &ldquo;Santa
                  Karina test&rdquo;: ask your partner whether they&apos;ve seen Santa Karina, then see
                  how they answer. Others compared the buzz to the stock market&apos;s year-end
                  &ldquo;Santa rally.&rdquo;
                </p>
              </section>

              <section id="not-confirmed" className="space-y-4 scroll-mt-24">
                <h2 className={h2Class}>What isn&apos;t confirmed</h2>
                <p>
                  You may see a story online that Karina asked staff to let fans film. Read it with
                  care. Ilgan Sports reported on November 29 that filming was officially restricted at
                  the fan meeting, and that Karina was said to have told staff not to stop fans from
                  filming. The report didn&apos;t name who said this. The Korea Herald later described
                  the claim as coming from accounts shared on fan communities.
                </p>
                <p>
                  aespa&apos;s public ticketing notice for the fan meeting doesn&apos;t spell out a
                  filming policy, and we couldn&apos;t find any statement about the claim from Karina
                  or SM Entertainment. So we&apos;re treating it as unconfirmed.
                </p>
              </section>

              <section id="dress-and-follow-ups" className="space-y-4 scroll-mt-24">
                <h2 className={h2Class}>The dress, and aespa&apos;s other Christmas content</h2>
                <p>
                  The dress was custom-made for Karina by KATHY Atelier, a Vietnamese designer brand.
                  It wasn&apos;t originally for sale, but after the fan meeting the brand opened
                  preorders for the design on its official social media.
                </p>
                <p>aespa also kept the holiday mood going on their own channels:</p>
                <ul className="list-disc space-y-2 pl-6">
                  {followUps.map((item) => (
                    <li key={item.date}>
                      <strong>{item.date}:</strong> {item.text}
                    </li>
                  ))}
                </ul>
                <div className="mx-auto w-full max-w-[20rem] pt-2">
                  <div className="aspect-[9/16] overflow-hidden rounded-[1.5rem] border border-[var(--border)] bg-black">
                    <iframe
                      className="h-full w-full"
                      src={`https://www.youtube-nocookie.com/embed/${challengeShort.youtubeId}`}
                      title={challengeShort.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                    />
                  </div>
                  <p className={`${captionClass} text-center`}>
                    A Santa-outfit challenge Short posted on aespa&apos;s official YouTube channel on
                    November 29, 2026, the second day of the fan meeting.
                  </p>
                </div>
              </section>

              <section id="fancam-culture" className="space-y-4 scroll-mt-24">
                <h2 className={h2Class}>Fancams, and respecting the person on stage</h2>
                <p>
                  In Korea, a fancam is called a <span lang="ko">직캠</span> (jikcam). It focuses on
                  one performer rather than the whole group, often capturing details that a
                  full-stage video might miss. Music shows post official ones, and fans film their
                  own at concerts and fan events, where the rules on filming depend on the event.
                  That&apos;s how a fan video can turn a fan meeting outfit into a talking point
                  overnight.
                </p>
                <p>
                  The attention wasn&apos;t all positive. The Korea Herald reported that some fan-shot
                  footage of Karina was later turned into sexualized edits and AI-altered images. That
                  is a different thing from a fancam. A fancam records a performance as it happened.
                  Editing someone&apos;s image into something they never chose to perform is not part
                  of enjoying it.
                </p>
                <p>
                  If you want to enjoy moments like Santa Karina, the official stage video is a good
                  place to start. Before sharing fan-shot footage, check the event&apos;s filming rules
                  and respect the original creator&apos;s rights.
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
