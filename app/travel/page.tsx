import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import SiteHeader from "../../components/SiteHeader";
import { getPostsByCategory } from "../../lib/posts";
import { STANDALONE_TRAVEL_GUIDES } from "../../lib/standaloneGuides";
import { TRAVEL_HUB_SECTIONS } from "../../lib/travelHubSections";

export const metadata: Metadata = {
  title: "Travel in Korea",
  description:
    "Map-friendly HAEMIL guides for exploring Korea through neighborhoods, food, local routes, and small details that make a trip easier to understand.",
  alternates: {
    canonical: "/travel",
  },
  openGraph: {
    title: "Travel in Korea | HAEMIL",
    description:
      "Map-friendly HAEMIL guides for exploring Korea through neighborhoods, food, local routes, and small details that make a trip easier to understand.",
    type: "website",
  },
};

function getPostAccent(category: string) {
  if (category === "travel" || category === "food") {
    return "var(--celadon)";
  }

  return "var(--accent)";
}

type TravelGuide = {
  id: string;
  category: string;
  categoryLabel: string;
  title: string;
  description: string;
  href: string;
  readingTime: string;
};

function TravelGuideCard({ guide }: { guide: TravelGuide }) {
  return (
    <Link
      href={guide.href}
      className="group flex h-full flex-col rounded-[1.25rem] border border-[var(--border)] bg-[var(--card)] p-4 transition hover:-translate-y-0.5 hover:shadow-md hover:shadow-[var(--shadow)] md:p-5"
    >
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs md:text-sm">
        <span style={{ color: getPostAccent(guide.category) }}>
          {guide.categoryLabel}
        </span>
        <span className="text-[var(--muted)]">{guide.readingTime}</span>
      </div>

      <h4 className="mt-2 text-lg font-semibold leading-snug transition group-hover:text-[var(--accent)] md:text-xl">
        {guide.title}
      </h4>

      <p className="mt-2 line-clamp-3 text-sm leading-6 text-[var(--muted)]">
        {guide.description}
      </p>
    </Link>
  );
}

export default function TravelPage() {
  const travelPosts = getPostsByCategory("travel");
  const travelGuides: TravelGuide[] = [
    ...STANDALONE_TRAVEL_GUIDES.map((guide) => ({
      id: guide.id,
      category: guide.category,
      categoryLabel: guide.categoryLabel,
      title: guide.title,
      description: guide.description,
      href: guide.href,
      readingTime: guide.readingTime,
    })),
    ...travelPosts.map((post) => ({
      id: String(post.id),
      category: post.category,
      categoryLabel: post.categoryLabel,
      title: post.title,
      description: post.description,
      href: `/${post.categorySlug}/${post.slug}`,
      readingTime: post.readingTime,
    })),
  ];

  // Each guide is shown once, in the section listed in lib/travelHubSections.ts.
  // Guides that are not placed there still appear under "More travel guides".
  const guidesByHref = new Map<string, TravelGuide>(
    travelGuides.map((guide) => [guide.href, guide])
  );
  const placed = new Set<string>();
  const sections = TRAVEL_HUB_SECTIONS.map((section) => {
    const groups = section.groups
      .map((group) => ({
        title: group.title,
        guides: group.hrefs.flatMap((href) => {
          const guide = guidesByHref.get(href);
          if (!guide || placed.has(href)) return [];
          placed.add(href);
          return [guide];
        }),
      }))
      .filter((group) => group.guides.length > 0);

    return {
      ...section,
      groups,
      count: groups.reduce((total, group) => total + group.guides.length, 0),
    };
  }).filter((section) => section.count > 0);
  const storyGuide = sections
    .find((section) => section.id === "real-travel-stories")
    ?.groups[0]?.guides[0];
  const unplacedGuides = travelGuides.filter((guide) => !placed.has(guide.href));

  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <section className="mx-auto max-w-6xl px-5 py-6 md:px-8">
        <SiteHeader />

        <section className="relative mt-8 overflow-hidden rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-6 md:p-10">
          <div className="absolute right-6 top-6 text-7xl font-semibold text-[var(--celadon)] opacity-10">
            T
          </div>

          <div className="relative md:flex md:items-center md:justify-between md:gap-8">
            <div className="md:min-w-0 md:flex-1">
              <Link
                href="/"
                className="mb-6 inline-flex text-sm font-semibold text-[var(--accent)]"
              >
                ← Back home
              </Link>

              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[var(--gold)]">
                Travel
              </p>

              <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
                Travel in Korea
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-[var(--muted)] md:text-lg">
                Map-friendly HAEMIL guides for exploring Korea through
                neighborhoods, food, local routes, and small details that
                make a trip easier to understand.
              </p>

              <p className="mt-5 max-w-2xl text-base leading-8 text-[var(--muted)]">
                Start here when you want to plan a Korea trip without turning
                it into a checklist. HAEMIL travel guides focus on places
                people actually visit, how areas feel, what to eat nearby,
                and how to choose a route that makes sense.
              </p>
            </div>

            <div className="relative mt-8 aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[var(--border)] shadow-md md:mt-0 md:w-[340px] md:shrink-0 lg:w-[380px]">
              <Image
                src="/images/home/travel-mookho-skywalk.jpg"
                alt=""
                fill
                sizes="(max-width: 767px) 100vw, 380px"
                className="object-cover object-[center_58%]"
              />
              <span className="absolute bottom-3 left-3 rounded-full bg-[var(--surface)]/85 px-3 py-1 text-xs font-semibold text-[var(--text)] shadow-sm">
                Mukho Skywalk
              </span>
            </div>
          </div>
        </section>

        <nav
          id="travel-sections"
          aria-label="Travel guide sections"
          className="mt-8 scroll-mt-32 md:scroll-mt-24"
        >
          <ul className="flex flex-wrap gap-2">
            {sections.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm font-semibold text-[var(--text)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  {section.title}{" "}
                  <span className="text-xs font-medium text-[var(--muted)]">
                    {section.count}
                    <span className="sr-only"> guides</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {sections.map((section) => (
          <section
            key={section.id}
            id={section.id}
            aria-labelledby={`${section.id}-title`}
            className="mt-12 scroll-mt-32 md:mt-16 md:scroll-mt-24"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[var(--gold)] md:text-sm">
              {section.eyebrow}
            </p>

            <h2
              id={`${section.id}-title`}
              className="mt-3 text-3xl font-semibold leading-tight md:text-4xl"
            >
              {section.title}
            </h2>

            <p className="mt-3 max-w-2xl leading-7 text-[var(--muted)]">
              {section.description}
            </p>

            {section.id === "real-travel-stories" && storyGuide ? (
              <div className="mt-6 grid overflow-hidden rounded-[1.75rem] border border-[var(--border)] bg-[var(--surface)] shadow-lg shadow-[var(--shadow)] md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
                <div className="relative aspect-[3/2] w-full md:aspect-auto md:min-h-[300px]">
                  <Image
                    src="/images/travel/3-days-in-gangneung/gangmun-beach-cover.webp"
                    alt="Gangmun Beach in Gangneung under a cloudy sky, with waves rolling onto the sand, a small rock offshore, and a seagull overhead."
                    fill
                    sizes="(max-width: 767px) 100vw, 480px"
                    className="object-cover"
                  />
                </div>

                <div className="flex flex-col p-5 md:p-8">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                    <span style={{ color: getPostAccent(storyGuide.category) }}>
                      {storyGuide.categoryLabel}
                    </span>
                    <span className="text-[var(--muted)]">{storyGuide.readingTime}</span>
                  </div>

                  <h3 className="mt-3 text-2xl font-semibold leading-tight md:text-3xl">
                    <Link
                      href={storyGuide.href}
                      className="transition hover:text-[var(--accent)]"
                    >
                      {storyGuide.title}
                    </Link>
                  </h3>

                  <p className="mt-3 leading-7 text-[var(--muted)]">
                    {storyGuide.description}
                  </p>

                  <ul className="mt-5 flex flex-col gap-2 text-sm font-semibold">
                    <li>
                      <Link href={storyGuide.href} className="text-[var(--accent)]">
                        Read the trip diary →
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/travel/how-to-book-ktx-tickets-in-korea"
                        className="text-[var(--accent)]"
                      >
                        Taking the same train? How to book KTX tickets →
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/travel/gangneung-travel-guide-first-time"
                        className="text-[var(--accent)]"
                      >
                        Planning your own visit? Gangneung travel guide →
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
            ) : (
              section.groups.map((group) => (
                <div key={group.title} className="mt-8">
                  <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--celadon)] md:text-sm">
                    {group.title}
                  </h3>

                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {section.id === "places-to-go" && group.title === "Seoul" && (
                      <Link
                        href="/travel/seoul"
                        className="group flex h-full flex-col rounded-[1.25rem] border border-[var(--border)] bg-[var(--surface)] p-4 shadow-md shadow-[var(--shadow)] transition hover:-translate-y-0.5 md:p-5"
                      >
                        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--gold)]">
                          Seoul area guides
                        </span>
                        <h4 className="mt-2 text-lg font-semibold leading-snug transition group-hover:text-[var(--accent)] md:text-xl">
                          Not sure where to start in Seoul?
                        </h4>
                        <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                          Start with HAEMIL’s Seoul area hub. Choose the side of
                          the city that fits your mood: old streets, young
                          neighborhoods, cafe streets, shopping, night views, or
                          riverside walks.
                        </p>
                        <span className="mt-3 text-sm font-semibold text-[var(--accent)]">
                          Explore Seoul guides →
                        </span>
                      </Link>
                    )}

                    {group.guides.map((guide) => (
                      <TravelGuideCard key={guide.href} guide={guide} />
                    ))}
                  </div>
                </div>
              ))
            )}

            <a
              href="#travel-sections"
              className="mt-6 inline-flex text-sm font-semibold text-[var(--muted)] transition hover:text-[var(--accent)]"
            >
              ↑ Back to sections
            </a>
          </section>
        ))}

        {unplacedGuides.length > 0 && (
          <section aria-labelledby="more-travel-guides-title" className="mt-12 md:mt-16">
            <h2
              id="more-travel-guides-title"
              className="text-3xl font-semibold leading-tight md:text-4xl"
            >
              More travel guides
            </h2>

            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {unplacedGuides.map((guide) => (
                <TravelGuideCard key={guide.href} guide={guide} />
              ))}
            </div>
          </section>
        )}

        <div className="pb-8" />
      </section>
    </main>
  );
}
