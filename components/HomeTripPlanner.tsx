import Link from "next/link";
import Image from "next/image";
import {
  STANDALONE_FOOD_GUIDES,
  STANDALONE_TRAVEL_GUIDES,
} from "../lib/standaloneGuides";

// Practical guides for a first trip, in reading order. Titles, descriptions,
// and reading times come from the hub guide lists.
const PRACTICAL_GUIDE_HREFS = [
  "/travel/korea-arrival-day-checklist-first-time",
  "/travel/how-to-get-from-incheon-airport-to-seoul",
  "/travel/how-to-book-ktx-tickets-in-korea",
  "/travel/how-to-use-t-money-card-in-korea",
  "/travel/korea-sim-esim-wifi-guide-first-time",
  "/food/how-restaurant-waitlists-work-in-korea",
];

const STORY_HREF = "/travel/3-days-in-gangneung";

const GUIDES = [...STANDALONE_TRAVEL_GUIDES, ...STANDALONE_FOOD_GUIDES];

function findGuide(href: string) {
  return GUIDES.find((guide) => guide.href === href);
}

export default function HomeTripPlanner() {
  const practicalGuides = PRACTICAL_GUIDE_HREFS.flatMap((href) => {
    const guide = findGuide(href);
    return guide ? [guide] : [];
  });
  const story = findGuide(STORY_HREF);

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-start">
      <div>
        <ul className="grid gap-3 sm:grid-cols-2">
          {practicalGuides.map((guide) => (
            <li key={guide.href}>
              <Link
                href={guide.href}
                className="group flex h-full flex-col rounded-[1.25rem] border border-[var(--border)] bg-[var(--card)] p-4 transition hover:-translate-y-0.5 hover:shadow-md hover:shadow-[var(--shadow)]"
              >
                <span className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                  <span className="font-semibold text-[var(--celadon)]">
                    {guide.categoryLabel}
                  </span>
                  <span className="text-[var(--muted)]">{guide.readingTime}</span>
                </span>
                <span className="mt-2 text-base font-semibold leading-snug text-[var(--text)] transition group-hover:text-[var(--accent)] md:text-lg">
                  {guide.title}
                </span>
                <span className="mt-1.5 line-clamp-2 text-sm leading-6 text-[var(--muted)]">
                  {guide.description}
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <Link
          href="/travel#travel-essentials"
          className="mt-5 inline-flex text-sm font-semibold text-[var(--accent)] transition hover:opacity-80"
        >
          See all travel essentials →
        </Link>
      </div>

      {story && (
        <article className="overflow-hidden rounded-[1.5rem] border border-[var(--border)] bg-[var(--surface)] shadow-lg shadow-[var(--shadow)]">
          <div className="relative aspect-[3/2] w-full">
            <Image
              src="/images/travel/3-days-in-gangneung/gangmun-beach-cover.webp"
              alt="Gangmun Beach in Gangneung under a cloudy sky, with waves rolling onto the sand, a small rock offshore, and a seagull overhead."
              fill
              sizes="(max-width: 1023px) 100vw, 420px"
              className="object-cover"
            />
          </div>

          <div className="p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[var(--gold)]">
              From my own trip
            </p>

            <h3 className="mt-3 text-xl font-semibold leading-snug md:text-2xl">
              <Link href={story.href} className="transition hover:text-[var(--accent)]">
                {story.title}
              </Link>
            </h3>

            <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
              {story.description}
            </p>

            <ul className="mt-4 flex flex-col gap-2 text-sm font-semibold">
              <li>
                <Link href={story.href} className="text-[var(--accent)]">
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
            </ul>
          </div>
        </article>
      )}
    </div>
  );
}
