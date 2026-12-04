// How the Travel hub (/travel) groups its guides into sections. This file
// only places guides: titles, descriptions, and the list of guides still come
// from lib/standaloneGuides.ts and lib/posts.ts. A guide that is not placed
// here still appears on the hub, under "More travel guides".

export type TravelHubGroup = {
  title: string;
  hrefs: string[];
};

export type TravelHubSection = {
  id: string;
  title: string;
  eyebrow: string;
  description: string;
  groups: TravelHubGroup[];
};

export const TRAVEL_HUB_SECTIONS: TravelHubSection[] = [
  {
    id: "real-travel-stories",
    title: "Real travel stories",
    eyebrow: "From my own trip",
    description: "Where I actually went, with my own photos and honest notes.",
    groups: [
      {
        title: "Gangneung",
        hrefs: ["/travel/3-days-in-gangneung"],
      },
    ],
  },
  {
    id: "travel-essentials",
    title: "Travel essentials",
    eyebrow: "For the days you're in Korea",
    description: "Transport, booking, phone, and money basics.",
    groups: [
      {
        title: "Arriving and getting around",
        hrefs: [
          "/travel/korea-arrival-day-checklist-first-time",
          "/travel/how-to-get-from-incheon-airport-to-seoul",
          "/travel/how-to-get-around-seoul-first-time",
          "/travel/how-to-use-korean-subway",
          "/travel/how-to-use-t-money-card-in-korea",
          "/travel/how-to-book-ktx-tickets-in-korea",
          "/travel/do-i-need-to-tap-out-on-korean-buses",
          "/travel/how-to-refund-a-t-money-card-in-korea",
        ],
      },
      {
        title: "Phone, maps, and apps",
        hrefs: [
          "/travel/korea-sim-esim-wifi-guide-first-time",
          "/travel/naver-map-kakaomap-korea-travel-guide",
          "/travel/korea-travel-apps-first-time",
        ],
      },
      {
        title: "Bags and budget",
        hrefs: [
          "/travel/luggage-storage-in-seoul-first-time",
          "/travel/how-to-use-subway-lockers-in-seoul",
          "/travel/is-korea-expensive-to-visit-first-time",
          "/travel/korea-tax-refund-guide-for-tourists",
        ],
      },
      {
        title: "Before you go",
        hrefs: [
          "/travel/things-to-know-before-visiting-korea-first-time",
          "/travel/korea-etiquette-tips-for-tourists",
        ],
      },
    ],
  },
  {
    id: "plan-your-trip",
    title: "Plan your trip",
    eyebrow: "Before you book",
    description: "When to go, how long to stay, and where to base yourself.",
    groups: [
      {
        title: "When to go",
        hrefs: [
          "/travel/best-time-to-visit-korea-first-time",
          "/travel/what-to-wear-in-korea-by-season",
          "/travel/korea-autumn-foliage-guide",
          "/travel/chuseok-korea-holiday-guide-first-time",
        ],
      },
      {
        title: "Itineraries and where to stay",
        hrefs: [
          "/travel/3-days-in-seoul-itinerary-first-time",
          "/travel/7-days-in-korea-itinerary-first-time",
          "/travel/where-to-stay-in-seoul-first-time",
        ],
      },
    ],
  },
  {
    id: "places-to-go",
    title: "Places to go",
    eyebrow: "Where to go",
    description: "Seoul by area, cities beyond Seoul, and things to do.",
    groups: [
      {
        title: "Seoul",
        hrefs: [
          "/travel/seoul-neighborhood-guide-first-time",
          "/travel/old-seoul-jongno-ikseondong-bukchon",
          "/travel/west-seoul-hongdae-yeonnam-mangwon",
          "/travel/trendy-seoul-seongsu-apgujeong-cheongdam",
          "/travel/shopping-seoul-myeongdong-namsan-dongdaemun",
          "/travel/night-seoul-han-river-namsan-euljiro",
          "/travel/international-seoul-itaewon-hannam-haebangchon",
        ],
      },
      {
        title: "Beyond Seoul",
        hrefs: [
          "/travel/where-to-go-in-busan-first-time",
          "/travel/gangneung-travel-guide-first-time",
        ],
      },
      {
        title: "Things to do",
        hrefs: [
          "/travel/what-to-do-in-myeongdong-first-time",
          "/travel/what-to-buy-in-korea-first-time",
          "/travel/jjimjilbang-korean-bathhouse-guide-first-time",
        ],
      },
    ],
  },
];

// The first guide in "Real travel stories" is shown as a large story card.
// Photo and follow-up links per story; a story without an entry gets a card
// without them.
export const FEATURED_SECTION_ID = "real-travel-stories";

export const FEATURED_STORIES: Record<
  string,
  {
    image?: { src: string; alt: string };
    links: { label: string; href: string }[];
  }
> = {
  "/travel/3-days-in-gangneung": {
    image: {
      src: "/images/travel/3-days-in-gangneung/gangmun-beach-cover.webp",
      alt: "Gangmun Beach in Gangneung under a cloudy sky, with waves rolling onto the sand, a small rock offshore, and a seagull overhead.",
    },
    links: [
      { label: "Read the trip diary →", href: "/travel/3-days-in-gangneung" },
      {
        label: "Taking the same train? How to book KTX tickets →",
        href: "/travel/how-to-book-ktx-tickets-in-korea",
      },
      {
        label: "Planning your own visit? Gangneung travel guide →",
        href: "/travel/gangneung-travel-guide-first-time",
      },
    ],
  },
};

export type TravelHubLayoutSection<T> = Omit<TravelHubSection, "groups"> & {
  featured?: T;
  groups: { title: string; guides: T[] }[];
  count: number;
};

/**
 * Places every guide exactly once: in the first section and group that lists
 * it, in the listed order. In "Real travel stories" the first story becomes
 * `featured` and any further stories stay in their groups as regular cards.
 * Guides that no section lists are returned as `unplaced`.
 */
export function layoutTravelHub<T extends { href: string }>(
  guides: T[],
  sections: TravelHubSection[] = TRAVEL_HUB_SECTIONS
): { sections: TravelHubLayoutSection<T>[]; unplaced: T[] } {
  const guidesByHref = new Map(guides.map((guide) => [guide.href, guide]));
  const placed = new Set<string>();

  const laidOut = sections
    .map((section) => {
      const groups = section.groups.map((group) => ({
        title: group.title,
        guides: group.hrefs.flatMap((href) => {
          const guide = guidesByHref.get(href);
          if (!guide || placed.has(href)) return [];
          placed.add(href);
          return [guide];
        }),
      }));

      let featured: T | undefined;
      if (section.id === FEATURED_SECTION_ID) {
        featured = groups.find((group) => group.guides.length > 0)?.guides.shift();
      }

      const nonEmptyGroups = groups.filter((group) => group.guides.length > 0);

      return {
        ...section,
        featured,
        groups: nonEmptyGroups,
        count:
          (featured ? 1 : 0) +
          nonEmptyGroups.reduce((total, group) => total + group.guides.length, 0),
      };
    })
    .filter((section) => section.count > 0);

  return {
    sections: laidOut,
    unplaced: guides.filter((guide) => !placed.has(guide.href)),
  };
}
