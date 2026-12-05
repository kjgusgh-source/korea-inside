import { getAllPosts } from "./posts";
import { getKpopGuideArticles } from "./kpopGuideArticles";
import {
  STANDALONE_DRAMA_GUIDES,
  STANDALONE_FOOD_GUIDES,
  STANDALONE_TRAVEL_GUIDES,
} from "./standaloneGuides";

/**
 * When each article first went live on haemilkorea.com, in Korea time.
 *
 * An article is listed only when that time was verified: the commit that
 * added the article landed on main, and Vercel's Production deployment of
 * that commit succeeded. The value is the success time of that deployment
 * (GitHub deployment status). Times are not taken from a first commit alone
 * and are never estimated.
 *
 * When you publish a new article, add it here with the success time of the
 * Production deployment that published it. Articles without a time do not
 * appear in "Recently published" on the home page.
 */
export const ARTICLE_PUBLISHED_AT: Record<string, string> = {
  "/travel/how-to-book-ktx-tickets-in-korea": "2026-12-03T14:14:04+09:00",
  "/food/how-restaurant-waitlists-work-in-korea": "2026-11-28T23:59:17+09:00",
  "/travel/3-days-in-gangneung": "2026-11-01T22:26:04+09:00",
  "/kpop/kpop-concert-id-check-korea": "2026-10-29T20:02:22+09:00",
  "/kpop/what-is-a-fanchant": "2026-10-26T13:49:06+09:00",
  "/kpop/kpop-birthday-cafes-korea": "2026-10-25T09:52:01+09:00",
  "/kpop/what-does-sunbae-and-hoobae-mean-in-kpop": "2026-10-09T13:41:36+09:00",
  "/kpop/who-is-monsta-x": "2026-10-07T18:36:42+09:00",
  "/travel/jjimjilbang-korean-bathhouse-guide-first-time": "2026-10-07T15:13:50+09:00",
  "/food/what-is-buldak": "2026-10-07T14:06:23+09:00",
  "/dramas/what-is-a-chaebol": "2026-10-01T15:48:18+09:00",
  "/travel/how-to-use-subway-lockers-in-seoul": "2026-09-30T22:27:33+09:00",
  "/travel/how-to-refund-a-t-money-card-in-korea": "2026-09-29T22:07:32+09:00",
  "/kpop/who-is-ourbirthday": "2026-09-07T21:16:05+09:00",
  "/travel/korea-autumn-foliage-guide": "2026-09-06T23:30:56+09:00",
  "/travel/do-i-need-to-tap-out-on-korean-buses": "2026-09-06T16:02:25+09:00",
  "/food/what-is-hotteok": "2026-09-05T21:07:45+09:00",
  "/kpop/who-is-pentagon": "2026-09-05T15:56:27+09:00",
  "/food/what-is-dujjonku-dubai-chewy-cookie": "2026-09-03T13:15:46+09:00",
  "/food/vegan-vegetarian-korea-guide-first-time": "2026-09-03T12:38:43+09:00",
  "/dramas/what-is-a-sageuk-in-kdramas": "2026-09-03T12:00:43+09:00",
  "/kpop/who-is-hyorisoo": "2026-09-03T11:22:11+09:00",
  "/food/what-is-butter-tteok": "2026-09-03T00:37:16+09:00",
  "/kpop/who-is-enhypen": "2026-09-02T21:07:25+09:00",
  "/dramas/what-is-makjang": "2026-09-01T21:14:10+09:00",
  "/expressions/what-is-chuseok": "2026-08-31T12:14:11+09:00",
  "/expressions/korean-age": "2026-08-28T21:08:00+09:00",
  "/kpop/who-is-bts": "2026-08-26T21:05:27+09:00",
  "/food/what-is-kimchi": "2026-08-26T13:24:40+09:00",
  "/kpop/what-is-a-lightstick-in-kpop": "2026-08-22T19:48:49+09:00",
  "/dramas/what-is-second-lead-syndrome-in-kdramas": "2026-08-22T19:30:58+09:00",
  "/kpop/what-is-a-photocard": "2026-08-22T19:10:39+09:00",
  "/food/what-is-a-korean-corn-dog": "2026-08-22T19:00:31+09:00",
  "/food/how-to-order-at-a-korean-restaurant": "2026-08-17T01:01:39+09:00",
  "/travel/chuseok-korea-holiday-guide-first-time": "2026-08-15T13:49:25+09:00",
  "/lifestyle/tiny-turtle-lucky-charms-korea": "2026-08-14T01:12:29+09:00",
  "/dramas/why-teach-you-a-lesson-is-a-good-first-kdrama": "2026-08-12T01:15:05+09:00",
  "/kpop/who-is-illit": "2026-08-10T14:43:29+09:00",
  "/kpop/le-sserafim-kim-chaewon-fancam-spotlight": "2026-08-06T12:46:11+09:00",
  "/food/naengmyeon-korean-cold-noodles-guide-first-time": "2026-07-25T20:48:14+09:00",
  "/food/korean-fried-chicken-menu-guide-first-time": "2026-07-24T23:34:31+09:00",
  "/travel/gangneung-travel-guide-first-time": "2026-07-17T14:59:03+09:00",
  "/food/korean-noodles-guide-first-time": "2026-07-13T23:28:46+09:00",
  "/food/korean-fried-chicken-chimaek-guide-first-time": "2026-07-13T23:19:20+09:00",
  "/food/korean-breakfast-guide-first-time": "2026-07-13T23:05:29+09:00",
  "/food/korean-pocha-night-food-guide-first-time": "2026-07-13T22:50:34+09:00",
  "/food/korean-soups-and-stews-guide-first-time": "2026-07-13T22:40:30+09:00",
  "/food/korean-cafe-culture-guide-first-time": "2026-07-13T22:29:25+09:00",
  "/food/myeongdong-street-food-guide-first-time": "2026-07-13T22:17:46+09:00",
  "/food/gwangjang-market-food-guide-first-time": "2026-07-13T22:05:06+09:00",
  "/travel/luggage-storage-in-seoul-first-time": "2026-07-13T21:43:20+09:00",
  "/travel/korea-sim-esim-wifi-guide-first-time": "2026-07-13T21:30:07+09:00",
  "/travel/korea-arrival-day-checklist-first-time": "2026-07-13T21:30:07+09:00",
  "/travel/korea-travel-apps-first-time": "2026-07-13T21:01:11+09:00",
  "/travel/7-days-in-korea-itinerary-first-time": "2026-07-13T20:29:03+09:00",
  "/travel/korea-etiquette-tips-for-tourists": "2026-07-13T20:18:19+09:00",
  "/travel/seoul-neighborhood-guide-first-time": "2026-07-13T17:03:42+09:00",
  "/travel/what-to-wear-in-korea-by-season": "2026-07-13T16:54:21+09:00",
  "/travel/best-time-to-visit-korea-first-time": "2026-07-13T16:33:53+09:00",
  "/travel/what-to-buy-in-korea-first-time": "2026-07-13T16:26:03+09:00",
  "/travel/is-korea-expensive-to-visit-first-time": "2026-07-13T16:06:11+09:00",
  "/travel/things-to-know-before-visiting-korea-first-time": "2026-07-13T15:33:38+09:00",
  "/food/how-to-order-food-in-korea": "2026-07-13T15:26:47+09:00",
  "/food/what-to-eat-in-korea-first-time": "2026-07-13T15:09:08+09:00",
  "/travel/how-to-get-around-seoul-first-time": "2026-07-13T14:56:45+09:00",
  "/travel/3-days-in-seoul-itinerary-first-time": "2026-07-13T14:47:21+09:00",
  "/travel/where-to-stay-in-seoul-first-time": "2026-07-13T14:05:11+09:00",
  "/kpop/what-is-a-music-show-in-kpop": "2026-07-12T23:31:02+09:00",
  "/kpop/what-is-dance-practice-in-kpop": "2026-07-12T22:07:00+09:00",
  "/kpop/what-does-debut-mean-in-kpop": "2026-07-12T18:30:45+09:00",
  "/kpop/what-is-a-title-track-in-kpop": "2026-07-12T18:16:10+09:00",
  "/kpop/stray-kids-felix-soul-beam-facecam-spotlight": "2026-07-12T17:08:09+09:00",
  "/kpop/hearts2hearts-ian-style-fancam-spotlight": "2026-07-12T16:51:03+09:00",
  "/kpop/chuu-xo-my-cyberlove-fancam-spotlight": "2026-07-12T16:42:06+09:00",
  "/kpop/babymonster-ahyeon-fancam-spotlight": "2026-07-12T16:30:00+09:00",
  "/kpop/what-does-concept-mean-in-kpop": "2026-07-12T16:16:22+09:00",
  "/kpop/what-is-point-choreography-in-kpop": "2026-07-12T16:09:13+09:00",
  "/kpop/what-does-comeback-mean-in-kpop": "2026-07-12T15:48:56+09:00",
  "/kpop/what-is-a-bias-wrecker-in-kpop": "2026-07-12T15:39:09+09:00",
  "/kpop/what-is-stage-presence-in-kpop": "2026-07-12T14:35:31+09:00",
  "/kpop/what-is-killing-part-in-kpop": "2026-07-12T14:14:42+09:00",
  "/travel/what-to-do-in-myeongdong-first-time": "2026-07-11T18:21:51+09:00",
  "/travel/how-to-get-from-incheon-airport-to-seoul": "2026-07-11T18:02:22+09:00",
  "/travel/naver-map-kakaomap-korea-travel-guide": "2026-07-11T17:42:21+09:00",
  "/travel/how-to-use-t-money-card-in-korea": "2026-07-11T17:14:26+09:00",
  "/travel/how-to-use-korean-subway": "2026-07-11T16:55:37+09:00",
  "/food/what-is-bunsik-korean-snack-food": "2026-07-11T16:40:35+09:00",
  "/food/what-is-gimbap-korean-seaweed-rice-roll": "2026-07-11T16:23:48+09:00",
  "/food/what-is-sundae-korean-blood-sausage": "2026-07-11T16:16:49+09:00",
  "/food/what-is-twigim-korean-fried-snacks": "2026-07-11T16:00:03+09:00",
  "/food/what-is-eomuk-korean-fish-cake": "2026-07-11T15:37:56+09:00",
  "/food/what-is-tteokbokki": "2026-07-11T15:29:17+09:00",
  "/food/how-to-eat-cup-ramyeon-at-a-korean-convenience-store": "2026-07-11T15:16:58+09:00",
  "/food/what-is-bungeoppang": "2026-07-11T14:35:21+09:00",
  "/food/what-is-korean-street-toast": "2026-07-11T14:08:59+09:00",
  "/dramas/why-itaewon-class-is-a-good-first-kdrama": "2026-07-11T12:54:49+09:00",
  "/food/what-to-eat-at-korean-convenience-store": "2026-07-11T12:25:42+09:00",
  "/kpop/why-kpop-idols-feel-like-anime-characters": "2026-07-11T11:56:54+09:00",
  "/kpop/choi-yena-catch-catch-fancam-spotlight": "2026-07-10T21:04:38+09:00",
  "/kpop/what-is-close-up-fancam-in-kpop": "2026-07-10T19:49:30+09:00",
  "/kpop/who-is-triples": "2026-07-09T16:38:22+09:00",
  "/kpop/what-is-waterbomb-korea": "2026-07-09T12:52:05+09:00",
  "/kpop/what-is-a-rookie-group-in-kpop": "2026-07-08T23:12:21+09:00",
  "/kpop/triples-kim-chaeyeon-baby-flower-fancam-spotlight": "2026-07-08T22:53:08+09:00",
  "/kpop/kwon-eunbi-waterbomb-fancam-spotlight": "2026-07-08T22:53:08+09:00",
  "/kpop/who-is-cortis": "2026-07-08T14:45:26+09:00",
  "/kpop/cortis-keonho-fancam-spotlight": "2026-07-07T22:13:58+09:00",
  "/kpop/illit-wonhee-fancam-spotlight": "2026-07-07T17:00:21+09:00",
  "/kpop/rescene-woni-fancam-spotlight": "2026-07-07T16:23:54+09:00",
  "/food/korean-bbq-guide-first-time": "2026-07-07T14:09:46+09:00",
  "/food/korean-market-food-guide": "2026-07-07T13:50:49+09:00",
  "/food/korean-convenience-store-food-guide": "2026-07-07T13:26:46+09:00",
  "/food/what-to-eat-in-seoul-first-time": "2026-07-07T13:05:15+09:00",
  "/travel/international-seoul-itaewon-hannam-haebangchon": "2026-07-07T12:41:39+09:00",
  "/travel/night-seoul-han-river-namsan-euljiro": "2026-07-06T22:47:06+09:00",
  "/travel/trendy-seoul-seongsu-apgujeong-cheongdam": "2026-07-06T22:32:50+09:00",
  "/travel/shopping-seoul-myeongdong-namsan-dongdaemun": "2026-07-06T22:32:50+09:00",
  "/travel/west-seoul-hongdae-yeonnam-mangwon": "2026-07-06T22:02:10+09:00",
  "/travel/old-seoul-jongno-ikseondong-bukchon": "2026-07-06T21:39:05+09:00",
  "/dramas/why-seoul-feels-like-a-kdrama": "2026-07-06T16:24:27+09:00",
  "/food/what-to-eat-in-busan": "2026-07-06T15:20:25+09:00",
  "/travel/where-to-go-in-busan-first-time": "2026-07-05T23:02:18+09:00",
  "/kpop/what-is-visual-in-kpop": "2026-07-04T14:42:49+09:00",
  "/kpop/what-is-center-in-kpop": "2026-07-03T15:34:50+09:00",
  "/kpop/what-is-maknae": "2026-07-02T14:28:41+09:00",
};

/**
 * Articles whose first publication time could not be verified: the commit
 * that added them has no successful Production deployment on record. They
 * keep working everywhere else; they are only left out of "Recently
 * published".
 */
export const ARTICLES_WITHOUT_VERIFIED_DATE: readonly string[] = [
  "/expressions/eokten-vs-jjinten",
  "/expressions/nunchi",
  "/kpop/glossary",
  "/kpop/what-does-bias-mean",
  "/kpop/what-is-a-fancam",
  "/kpop/what-is-aegyo",
  "/kpop/what-is-ending-fairy",
  "/lifestyle/dopamine-korean-culture",
  "/lifestyle/korean-convenience-store-culture",
  "/lifestyle/pc-bang-culture",
  "/memes/form-is-crazy",
  "/memes/lucky-vicky",
  "/nightlife/seoul-after-midnight",
  // Not on Production yet: added in this change, so it has no Production
  // deployment time. After the merge, move it to ARTICLE_PUBLISHED_AT with
  // the success time of the Production deployment that publishes it, and
  // remove it from this list.
  "/travel/korea-tax-refund-guide-for-tourists",
];

export type Article = {
  href: string;
  title: string;
  description: string;
  label: string;
  readingTime?: string;
};

export type PublishedArticle = Article & { publishedAt: string };

/** Every article page: culture posts, standalone guides, and K-pop guides. */
export function getArticles(): Article[] {
  const posts: Article[] = getAllPosts().map((post) => ({
    href: `/${post.categorySlug}/${post.slug}`,
    title: post.title,
    description: post.description,
    label: post.categoryLabel,
    readingTime: post.readingTime,
  }));

  const guides: Article[] = [
    ...STANDALONE_TRAVEL_GUIDES,
    ...STANDALONE_FOOD_GUIDES,
    ...STANDALONE_DRAMA_GUIDES,
  ].map((guide) => ({
    href: guide.href,
    title: guide.title,
    description: guide.description,
    label: guide.categoryLabel,
    readingTime: guide.readingTime,
  }));

  const kpopGuides: Article[] = getKpopGuideArticles().map((article) => ({
    href: article.href,
    title: article.title,
    description: article.description,
    label: article.label,
  }));

  return [...posts, ...guides, ...kpopGuides];
}

/** The newest articles with a verified publication time, newest first. */
export function getRecentlyPublished(limit: number): PublishedArticle[] {
  return getArticles()
    .flatMap((article) => {
      const publishedAt = ARTICLE_PUBLISHED_AT[article.href];
      return publishedAt ? [{ ...article, publishedAt }] : [];
    })
    .sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt))
    .slice(0, limit);
}

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

/** "2026-12-03T14:14:04+09:00" → "Dec 3, 2026" (the Korea-time date). */
export function formatPublishedDate(publishedAt: string) {
  const [year, month, day] = publishedAt.slice(0, 10).split("-").map(Number);
  return `${MONTHS[month - 1]} ${day}, ${year}`;
}
