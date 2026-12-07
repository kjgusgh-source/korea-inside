import Link from "next/link";
import { notFound } from "next/navigation";
import SiteHeader from "../../../../components/SiteHeader";
import MediaFeatureCard from "../../../../components/MediaFeatureCard";
import {
  getKpopGroupById,
  getKpopGroups,
  getKpopMemberById,
} from "../../../../lib/kpopData";
import { getMediaItems } from "../../../../lib/media";
import { publishedMemberIds } from "../../../../lib/publishedGuides";
import MoreKpopGuides from "../../../../components/MoreKpopGuides";
import RelatedKpopGuideLinks from "../../../../components/RelatedKpopGuideLinks";
import JsonLd from "../../../../components/JsonLd";
import type { Metadata } from "next";

type PageProps = {
  params: Promise<{
    group: string;
    member: string;
  }>;
};

// Meta title/description overrides for a small set of published member pages
// whose Search Console CTR is low relative to their ranking (Notion: K-pop
// member profile pages meta title/description review). Scoped to these 4
// pages only -- does not change the shared template for any other member.
const memberMetaOverrides: Record<
  string,
  { title: string; description: string }
> = {
  "triples/kim-chaeyeon": {
    title: "Kim ChaeYeon (tripleS) Fancam & Profile Guide | HAEMIL",
    description:
      "Meet tripleS's Kim ChaeYeon (S4), a former child actress known from Korean TV, now winning new fans with the bright, camera-friendly charm of her Baby Flower fancam.",
  },
  "cortis/keonho": {
    title: "Keonho (CORTIS) Fancam & Profile Guide | HAEMIL",
    description:
      "Get to know CORTIS's Keonho, the rookie idol fans nicknamed \"French Fry Boy\" - see why his JoyRide fancam energy is making him easy to remember.",
  },
  "illit/wonhee": {
    title: "Wonhee (ILLIT) Fancam & Profile Guide | HAEMIL",
    description:
      "Discover ILLIT's Wonhee, whose clear expressions and small stage moments make her fancams easy to rewatch - a good first member to follow.",
  },
  "ive/leeseo": {
    title: "Leeseo IVE Profile & Fancam Guide (Lee Seo) | HAEMIL",
    description:
      "Meet IVE's Leeseo, often searched as “Lee Seo IVE.” Learn about IVE's maknae through fancams, ending fairy moments, stage growth, and Korean fan context.",
  },
  "seventeen/mingyu": {
    title: "Mingyu (SEVENTEEN) Fancam & Profile Guide | HAEMIL",
    description:
      "Get to know SEVENTEEN's Mingyu through fancams, stage moments, Korean fan context, and simple watch points in this friendly HAEMIL member guide.",
  },
};

export function generateStaticParams() {
  return getKpopGroups().flatMap((group) =>
    group.members.map((member) => ({
      group: group.id,
      member: member.id,
    }))
  );
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { group: groupId, member: memberId } = await params;
  const group = getKpopGroupById(groupId);
  const member = getKpopMemberById(groupId, memberId);

  if (!group || !member) {
    return {
      title: "K-pop Member Guide",
    };
  }

  const override = memberMetaOverrides[`${groupId}/${memberId}`];

  // Member pages not listed in publishedMemberIds are unfinished stubs:
  // keep the URL reachable but out of the search index until published.
  const isPublished = publishedMemberIds.some(
    (entry) => entry.groupId === group.id && entry.memberId === member.id
  );

  const title =
    override?.title ??
    `${member.name} ${group.name} Guide | Fancam, Stage Charm & Korean Fan Words`;
  const description =
    override?.description ??
    member.intro ??
    `A friendly guide to ${member.name} of ${group.name}, including stage charm, fancam points, Korean fan expressions, and cultural context.`;

  return {
    // Override titles already end with the brand: render them as written,
    // without the root "%s | HAEMIL" template. OG/Twitter keep `title`.
    title: override ? { absolute: title } : title,
    description,
    alternates: {
      canonical: `/kpop/${group.id}/${member.id}`,
    },
    ...(isPublished
      ? {}
      : {
          robots: {
            index: false,
            follow: true,
            googleBot: {
              index: false,
              follow: true,
            },
          },
        }),
    openGraph: {
      title,
      description,
      url: `https://haemilkorea.com/kpop/${group.id}/${member.id}`,
      siteName: "HAEMIL",
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default async function KpopMemberPage({ params }: PageProps) {
  const { group: groupId, member: memberId } = await params;
  const group = getKpopGroupById(groupId);
  const member = getKpopMemberById(groupId, memberId);

  if (!group || !member) {
    notFound();
  }

  const relatedMediaItems = getMediaItems().filter((item) =>
    (member.relatedMediaIds ?? []).includes(item.id)
  );
  const siteUrl = "https://haemilkorea.com";
const pageUrl = `${siteUrl}/kpop/${group.id}/${member.id}`;

const pageTitle = `${member.name} ${group.name} Guide | Fancam, Stage Charm & Korean Fan Words`;
const pageDescription =
  member.intro ??
  `A friendly guide to ${member.name} of ${group.name}, including stage charm, fancam points, Korean fan expressions, and cultural context.`;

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
        name: "K-pop",
      },
      {
        "@type": "Thing",
        name: group.name,
      },
      {
        "@type": "Thing",
        name: member.name,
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
        name: group.name,
        item: `${siteUrl}/kpop/${group.id}`,
      },
      {
        "@type": "ListItem",
        position: 4,
        name: member.name,
        item: pageUrl,
      },
    ],
  },
];

  const intro =
    member.intro ??
    `${member.name} is a member of ${group.name}. This page collects performance notes, fan-friendly explanations, and Korean culture context for new visitors.`;

  const whyFansLike = member.whyFansLike ?? [
    member.note,
    "Fans often notice small stage details, expressions, and performance moments through fancams.",
  ];

  const watchPoints = member.watchPoints ?? [
    "Start with one official video or fancam.",
    "Look for small expressions, timing, gestures, and the way the performance feels different from a full-stage view.",
    "Come back to the cultural notes to understand why fans talk about these moments.",
  ];

  return (
    <>
    <JsonLd data={structuredData} />
    <main className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <SiteHeader />

      <section className="mx-auto max-w-6xl px-5 py-10 md:px-8 md:py-14">
        <Link
          href={`/kpop/${group.id}`}
          className="text-sm font-semibold text-[var(--accent)] transition hover:opacity-80"
        >
          ← Back to {group.name}
        </Link>

        <div className="mt-8 rounded-[2rem] border border-[var(--border)] bg-[var(--card)] p-6 shadow-sm md:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[var(--gold)]">
            Member guide
          </p>

          <h1 className="mt-4 text-4xl font-semibold leading-tight md:text-6xl">
            {member.name}
          </h1>

          <p className="mt-3 text-lg font-medium text-[var(--muted)]">
            {group.name}
          </p>

          {member.profileFacts && member.profileFacts.length > 0 ? (
            <div className="mt-6 grid gap-5 md:grid-cols-2 md:items-start md:gap-6">
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 md:p-5">
                <p className="text-base leading-8 text-[var(--muted)] md:text-lg">
                  {intro}
                </p>
              </div>

              <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 md:p-5">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--gold)]">
                  Quick notes
                </p>
                <p className="mt-1.5 text-sm leading-6 text-[var(--muted)]">
                  A few basics before you watch the fancam.
                </p>
                <dl className="mt-3 space-y-2.5">
                  {member.profileFacts.map((fact) => (
                    <div key={fact.label}>
                      <dt className="text-xs font-semibold uppercase tracking-[0.15em] text-[var(--text)]">
                        {fact.label}
                      </dt>
                      <dd className="mt-1 text-sm leading-6 text-[var(--muted)]">
                        {fact.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          ) : (
            <p className="mt-6 max-w-3xl text-base leading-8 text-[var(--muted)] md:text-lg">
              {intro}
            </p>
          )}
        </div>

        <section className="mt-8 grid gap-5 lg:grid-cols-3">
          <article className="rounded-[2rem] border border-[var(--border)] bg-[var(--card)] p-6 shadow-sm lg:col-span-2">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--gold)]">
              Why fans notice this member
            </p>

            <div className="mt-5 space-y-4">
              {whyFansLike.map((point) => (
                <p
                  key={point}
                  className="rounded-2xl bg-[var(--surface)] p-4 text-sm leading-7 text-[var(--muted)]"
                >
                  {point}
                </p>
              ))}
            </div>
          </article>

          <article className="rounded-[2rem] border border-[var(--border)] bg-[var(--card)] p-6 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--gold)]">
              Watch points
            </p>

            <ul className="mt-5 space-y-3 text-sm leading-7 text-[var(--muted)]">
              {watchPoints.map((point) => (
                <li key={point} className="rounded-2xl bg-[var(--surface)] p-4">
                  {point}
                </li>
              ))}
            </ul>
          </article>
        </section>

        {member.koreanExpression && (
          <section className="mt-8 rounded-[2rem] border border-[var(--border)] bg-[var(--card)] p-6 shadow-sm md:p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[var(--gold)]">
              Korean expression
            </p>

            <h2 className="mt-4 text-3xl font-semibold">
              {member.koreanExpression.hangul}
            </h2>

            <p className="mt-2 text-sm font-medium text-[var(--muted)]">
              {member.koreanExpression.romanization}
            </p>

            <p className="mt-5 text-base leading-8 text-[var(--muted)]">
              <span className="font-semibold text-[var(--text)]">Meaning:</span>{" "}
              {member.koreanExpression.meaning}
            </p>

            <p className="mt-4 rounded-2xl bg-[var(--surface)] p-4 text-sm leading-7 text-[var(--muted)]">
              {member.koreanExpression.note}
            </p>
          </section>
        )}

        {member.culturalContext && (
          <section className="mt-8 rounded-[2rem] border border-[var(--border)] bg-[var(--card)] p-6 shadow-sm md:p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[var(--gold)]">
              Cultural context
            </p>

            <h2 className="mt-4 text-3xl font-semibold">
              Why this kind of moment matters
            </h2>

            <p className="mt-5 max-w-4xl text-base leading-8 text-[var(--muted)]">
              {member.culturalContext}
            </p>
          </section>
        )}

        <section className="mt-10">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[var(--gold)]">
                Video shelf
              </p>
              <h2 className="mt-3 text-3xl font-semibold">
                Start with one clip
              </h2>
            </div>

            <Link
              href="/kpop"
              className="text-sm font-semibold text-[var(--accent)] transition hover:opacity-80"
            >
              Request another idol →
            </Link>
          </div>

          {relatedMediaItems.length > 0 ? (
            <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {relatedMediaItems.map((item, index) => (
                <MediaFeatureCard
                  key={item.id}
                  item={item}
                  featured={index === 0}
                />
              ))}
            </div>
          ) : (
            <div className="mt-8 rounded-[1.5rem] border border-dashed border-[var(--border)] bg-[var(--card)] p-6">
              <p className="text-sm font-semibold text-[var(--text)]">
                Videos coming soon
              </p>
              <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                This member page is ready. Official fancams and stage clips can
                be connected here later.
              </p>
            </div>
          )}
        </section>

        {member.sources && member.sources.length > 0 && (
          <section className="mt-10 rounded-[2rem] border border-[var(--border)] bg-[var(--card)] p-6 shadow-sm md:p-8">
            <h2 className="text-2xl font-semibold">
              Sources &amp; further reading
            </h2>

            <ul className="mt-4 list-disc space-y-2 pl-6 text-sm leading-7 text-[var(--muted)]">
              {member.sources.map((source) => (
                <li key={source.href}>
                  <a
                    href={source.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4"
                  >
                    {source.label}
                  </a>
                  {source.detail ? ` — ${source.detail}` : null}
                </li>
              ))}
            </ul>
          </section>
        )}
      </section>
      <RelatedKpopGuideLinks memberId={member.id} />
      <MoreKpopGuides currentGroupId={group.id} currentMemberId={member.id} />
    </main>
    </>
  );
}
