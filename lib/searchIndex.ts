import { getKpopGuideArticles } from "./kpopGuideArticles";
import { getPublishedMemberGuides } from "./publishedGuides";
import { getAllPosts } from "./posts";
import { getKpopGroups } from "./kpopData";
import { getKpopSoloArtists } from "./kpopSoloArtists";
import {
  STANDALONE_DRAMA_GUIDES,
  STANDALONE_FOOD_GUIDES,
  STANDALONE_TRAVEL_GUIDES,
} from "./standaloneGuides";

// Hub pages that are content in their own right. Title and description are
// the page's own metadata (app/travel/seoul/page.tsx).
const CONTENT_HUBS = [
  {
    title: "Seoul Travel Guides",
    description:
      "Map-friendly HAEMIL guides for understanding Seoul by area, mood, and local movement.",
    href: "/travel/seoul",
    category: "Travel guide",
  },
];

export type SearchItem = {
  title: string;
  description: string;
  href: string;
  category: string;
  keywords: string[];
};

function normalizeText(value: string) {
  return value
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s_-]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function compactText(value: string) {
  return normalizeText(value).replace(/[\s_-]/g, "");
}

export function getSearchIndex(): SearchItem[] {
  const culturePosts: SearchItem[] = getAllPosts().map((post) => ({
    title: post.title,
    description: post.description,
    href: `/${post.categorySlug}/${post.slug}`,
    category: post.categoryLabel,
    keywords: [
      post.title,
      post.description,
      post.excerpt,
      post.categoryLabel,
      post.categorySlug,
      post.slug,
      ...(post.tags ?? []),
    ],
  }));

  const kpopGuides: SearchItem[] = getKpopGuideArticles().map((article) => ({
    title: article.title,
    description: article.description,
    href: article.href,
    category: article.label,
    keywords: [
      article.title,
      article.description,
      article.label,
      article.href,
      "kpop",
      "k-pop",
      "korean fan words",
    ],
  }));

  const memberGuides: SearchItem[] = getPublishedMemberGuides().map(
    ({ group, member }) => ({
      title: `${member.name} ${group.name} Guide`,
      description:
        member.intro ??
        member.note ??
        `A friendly guide to ${member.name} from ${group.name}.`,
      href: `/kpop/${group.id}/${member.id}`,
      category: `${group.name} member guide`,
      keywords: [
        member.name,
        member.id,
        member.note,
        member.intro ?? "",
        member.koreanExpression?.hangul ?? "",
        member.koreanExpression?.romanization ?? "",
        member.koreanExpression?.meaning ?? "",
        group.name,
        group.id,
        "kpop",
        "k-pop",
        "idol",
        "fancam",
        "member guide",
      ],
    })
  );

  // Pages added below come after the original sources, so results that
  // score the same keep their previous order.
  const kpopGroups: SearchItem[] = getKpopGroups().map((group) => ({
    title: group.name,
    description: group.description,
    href: `/kpop/${group.id}`,
    category: "K-pop group",
    keywords: [
      group.name,
      group.id,
      group.description,
      ...group.starterTags,
      ...group.members.map((member) => member.name),
      "kpop",
      "k-pop",
      "group",
    ],
  }));

  // Only solo artists with their own profile page (the same rule as the
  // sitemap); the others link to a spotlight already listed in kpopGuides.
  const soloArtists: SearchItem[] = getKpopSoloArtists()
    .filter((artist) => artist.href === `/kpop/${artist.id}`)
    .map((artist) => ({
      title: artist.name,
      description: artist.description,
      href: artist.href,
      category: "K-pop solo artist",
      keywords: [
        artist.name,
        artist.id,
        artist.note,
        artist.description,
        ...artist.tags,
        "kpop",
        "k-pop",
        "solo",
      ],
    }));

  const standaloneGuides: SearchItem[] = [
    ...STANDALONE_TRAVEL_GUIDES,
    ...STANDALONE_FOOD_GUIDES,
    ...STANDALONE_DRAMA_GUIDES,
  ].map((guide) => ({
    title: guide.title,
    description: guide.description,
    href: guide.href,
    category: guide.categoryLabel,
    keywords: [
      guide.title,
      guide.description,
      guide.categoryLabel,
      guide.category,
      guide.href,
    ],
  }));

  const contentHubs: SearchItem[] = CONTENT_HUBS.map((hub) => ({
    ...hub,
    keywords: [hub.title, hub.description, hub.category, hub.href],
  }));

  const items = [
    ...kpopGuides,
    ...memberGuides,
    ...culturePosts,
    ...kpopGroups,
    ...soloArtists,
    ...standaloneGuides,
    ...contentHubs,
  ];

  // One result per page.
  const seen = new Set<string>();
  return items.filter((item) => {
    if (seen.has(item.href)) return false;
    seen.add(item.href);
    return true;
  });
}

export function searchItems(query: string) {
  const normalizedQuery = normalizeText(query);
  const compactQuery = compactText(query);

  if (!normalizedQuery) {
    return [];
  }

  const queryTerms = normalizedQuery.split(" ").filter(Boolean);

  return getSearchIndex()
    .map((item) => {
      const title = normalizeText(item.title);
      const description = normalizeText(item.description);
      const category = normalizeText(item.category);
      const href = normalizeText(item.href);
      const keywords = normalizeText(item.keywords.join(" "));
      const haystack = `${title} ${description} ${category} ${href} ${keywords}`;
      const compactHaystack = compactText(haystack);

      let score = 0;

      if (title.includes(normalizedQuery)) score += 20;
      if (category.includes(normalizedQuery)) score += 10;
      if (href.includes(normalizedQuery)) score += 8;
      if (keywords.includes(normalizedQuery)) score += 8;
      if (description.includes(normalizedQuery)) score += 5;
      if (compactQuery && compactHaystack.includes(compactQuery)) score += 8;

      queryTerms.forEach((term) => {
        if (title.includes(term)) score += 6;
        if (category.includes(term)) score += 4;
        if (href.includes(term)) score += 3;
        if (keywords.includes(term)) score += 3;
        if (description.includes(term)) score += 2;
        if (haystack.includes(term)) score += 1;
      });

      return {
        item,
        score,
      };
    })
    .filter((result) => result.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((result) => result.item);
}