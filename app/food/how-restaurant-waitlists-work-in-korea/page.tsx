import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "../../../components/SiteHeader";
import JsonLd from "../../../components/JsonLd";
import ArticlePhoto from "../../../components/ArticlePhoto";

const siteUrl = "https://haemilkorea.com";
const path = "/food/how-restaurant-waitlists-work-in-korea";
const pageUrl = `${siteUrl}${path}`;
const pageTitle = "How Restaurant Waitlists Work in Korea: Apps, Tablets & Paper Lists";
const pageDescription =
  "How Korean restaurant waitlists actually work: waiting tablets, paper lists, café order waits, and what to do without a Korean phone number.";
const visitKoreaGuideUrl =
  "https://english.visitkorea.or.kr/svc/contents/contentsView.do?menuSn=219&vcontsId=1590988";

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

const h2Class = "text-2xl font-semibold leading-tight md:text-3xl";
const h3Class = "pt-2 text-xl font-semibold leading-snug md:text-2xl";
const inlineLinkClass =
  "font-semibold text-[var(--text)] underline decoration-[var(--accent)] decoration-2 underline-offset-4";

export default function HowRestaurantWaitlistsWorkInKoreaPage() {
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: pageTitle,
      description: pageDescription,
      url: pageUrl,
      mainEntityOfPage: { "@type": "WebPage", "@id": pageUrl },
      author: { "@type": "Organization", name: "HAEMIL", url: siteUrl },
      publisher: { "@type": "Organization", name: "HAEMIL", url: siteUrl },
      inLanguage: "en",
      about: [
        { "@type": "Thing", name: "Korean restaurants" },
        { "@type": "Thing", name: "Restaurant waitlists" },
        { "@type": "Thing", name: "Gangneung" },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
        { "@type": "ListItem", position: 2, name: "Food", item: `${siteUrl}/food` },
        { "@type": "ListItem", position: 3, name: "How Restaurant Waitlists Work in Korea", item: pageUrl },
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
              <Link href="/food" className="text-sm font-medium text-[var(--accent)] hover:underline">
                ← Back to Food
              </Link>
              <p className="mt-8 text-xs font-semibold uppercase tracking-[0.22em] text-[var(--gold)]">
                Food guide
              </p>
              <h1 className="mt-4 max-w-4xl text-4xl font-semibold leading-[1.12] tracking-tight md:text-6xl">
                How Restaurant Waitlists Work in Korea: Apps, Tablets &amp; Paper Lists
              </h1>
              <p className="mt-6 text-sm text-[var(--muted)]">8 min read</p>
            </header>

            <div className="mx-auto max-w-3xl space-y-11 px-6 py-9 text-base leading-8 md:mx-0 md:max-w-[62rem] md:px-12 md:py-12 md:text-lg md:leading-9">
              <section aria-label="Introduction" className="space-y-5">
                <p>
                  You arrive at a popular restaurant in Korea, ready for a good meal. There are people
                  outside, but you can&apos;t tell if they&apos;re waiting for a table, picking up an
                  order, or just hanging around.
                </p>
                <p>Should you stand in line? Find a tablet? Ask a staff member?</p>
                <p>
                  The confusing part is that{" "}
                  <strong>not every Korean restaurant handles waiting the same way.</strong>
                </p>
                <p>
                  During my three-day trip to Gangneung in September 2026, I experienced three different
                  kinds of waiting: a digital waitlist, a line followed by a long drink-preparation
                  wait, and a handwritten waiting list.
                </p>
                <p>
                  Here&apos;s how they worked and what I&apos;d recommend to someone visiting Korea for
                  the first time.
                </p>
              </section>

              <section id="before-you-go" className="space-y-4 scroll-mt-24">
                <h2 className={h2Class}>1. Before You Go: Check How the Restaurant Handles Waiting</h2>
                <p>
                  If there&apos;s a restaurant you really want to visit, check its waiting system before
                  leaving your hotel.
                </p>
                <p>A few places worth checking are:</p>
                <ul className="list-disc space-y-2 pl-6">
                  <li>
                    <strong>CATCHTABLE:</strong>{" "}A Korean app that some restaurants use for
                    reservations and waitlists. International visitors can use{" "}
                    <strong>CATCHTABLE GLOBAL</strong>, a version made for travelers (more on that
                    below).
                  </li>
                  <li>
                    <strong>
                      Tabling (<span lang="ko">테이블링</span>):
                    </strong>{" "}
                    Another Korean service used for restaurant waiting and reservations. Registration
                    requirements and available features can vary.
                  </li>
                  <li>
                    <strong>The restaurant&apos;s official Instagram:</strong>{" "}Some businesses post
                    waiting instructions, opening hours, or announcements there.
                  </li>
                </ul>
                <p>
                  If you can&apos;t find anything online, don&apos;t worry. Some restaurants still
                  handle waiting entirely in person.
                </p>
                <p>The important thing is not to assume every restaurant uses the same app.</p>
              </section>

              <section id="arriving" className="space-y-4 scroll-mt-24">
                <h2 className={h2Class}>2. Arriving at the Restaurant: What Should You Look For?</h2>
                <p>When you arrive, first look around the entrance.</p>

                <h3 className={h3Class}>If you see a tablet or waiting kiosk</h3>
                <p>
                  The restaurant may use a digital waiting system. Check whether you need to enter your
                  party size, phone number, or other information.
                </p>
                <p>
                  Before registering, make sure you understand how you&apos;ll know when it&apos;s your
                  turn.
                </p>

                <h3 className={h3Class}>If you see a notebook or waiting sheet</h3>
                <p>Look for spaces to write your name and the number of people in your group.</p>
                <p>
                  Some restaurants use a simple handwritten list, and staff call customers when a table
                  is ready.
                </p>

                <h3 className={h3Class}>If there&apos;s a line outside</h3>
                <p>
                  Check what the line is for. People might be waiting to register, enter the
                  restaurant, or order food.
                </p>

                <h3 className={h3Class}>If you can&apos;t find any waiting instructions</h3>
                <p>Ask a staff member.</p>
                <p>
                  Even if a table looks empty, don&apos;t assume you can sit down immediately. The
                  restaurant may have a waiting list or reserved tables.
                </p>
                <p>
                  I&apos;ve also encountered restaurants where the waiting sheet wasn&apos;t displayed
                  at the entrance. You had to ask a staff member for it.
                </p>
                <p>Sometimes a quick question saves a lot of confusion.</p>
              </section>

              <section id="donghwa-garden" className="space-y-4 scroll-mt-24">
                <h2 className={h2Class}>3. Donghwa Garden: Registering at a Tablet and Tracking My Place</h2>
                <p>
                  One of the most memorable waits on my Gangneung trip was at Donghwa Garden (
                  <span lang="ko">동화가든</span>), known for its spicy jjamppong sundubu.
                </p>
                <p>I had no idea it would be so crowded.</p>
                <ArticlePhoto
                  src="/images/travel/3-days-in-gangneung/donghwa-garden-storefront.webp"
                  alt="The Donghwa Garden restaurant building in Gangneung, with its Korean sign."
                  width={900}
                  height={1200}
                />
                <p>
                  I registered using one of the three tablets outside the restaurant and entered my
                  Korean phone number. My waitlist registration was linked to the CATCHTABLE app, and I
                  received notifications through both the app and KakaoTalk.
                </p>
                <p>
                  The useful part was being able to check how many groups were ahead of me and the
                  estimated waiting time.
                </p>
                <p>
                  Instead of standing in the same spot for two hours, I walked around the nearby area
                  and spent some time sitting in the waiting area outside the restaurant.
                </p>
                <p>
                  <strong>My total wait was around two hours.</strong>
                </p>
                <p>
                  The estimated time helped me plan, but it&apos;s still an estimate, not a guaranteed
                  seating time.
                </p>
                <p>
                  My advice? If you join a digital waitlist, keep checking your position and follow the
                  restaurant&apos;s instructions about when you need to return.
                </p>
                <p>
                  One important detail: I used a Korean phone number. I didn&apos;t test whether
                  Donghwa Garden&apos;s on-site tablets accepted foreign numbers or worked with
                  CATCHTABLE GLOBAL.
                </p>
              </section>

              <section id="toetmaru" className="space-y-4 scroll-mt-24">
                <h2 className={h2Class}>4. Toetmaru: A Short Line Doesn&apos;t Always Mean a Short Wait</h2>
                <p>
                  At Toetmaru (<span lang="ko">툇마루</span>), a café famous for black sesame coffee, I
                  had a different experience.
                </p>
                <p>
                  When I arrived, people were lining up in front of the café. I couldn&apos;t use remote
                  waiting that day, so I joined the line.
                </p>
                <p>
                  The line didn&apos;t look especially long, so I thought it wouldn&apos;t take too much
                  time.
                </p>
                <p>
                  But after reaching the counter, ordering, and paying, a staff member told me my coffee
                  would take about 30–40 minutes.
                </p>
                <p>
                  I entered my phone number when ordering and received a KakaoTalk notification when my
                  drink was ready.
                </p>
                <p>
                  Unlike my CATCHTABLE restaurant wait, I couldn&apos;t see a live countdown or how many
                  orders were ahead of mine.
                </p>
                <p>
                  I walked around nearby for a little while, but I felt uneasy because I didn&apos;t
                  know exactly when my coffee would be ready. So I stayed close to the café.
                </p>
                <p>
                  In the end, my coffee was ready about 30 minutes after I ordered. Counting the time in
                  line, the whole wait was about an hour.
                </p>
                <p>
                  When I finally got my coffee, I couldn&apos;t find an available seat and took it away.
                </p>
                <ArticlePhoto
                  src="/images/travel/3-days-in-gangneung/toetmaru-black-sesame-coffee.webp"
                  alt="Toetmaru's black sesame coffee in a takeaway cup, resting on a wooden log bench."
                  width={900}
                  height={1200}
                />
                <p>
                  <strong>What I learned:</strong>{" "}A short ordering line doesn&apos;t necessarily
                  mean you&apos;ll get your food or drink quickly.
                </p>
                <p>
                  And remember that waiting for a table and waiting for an order you&apos;ve already
                  paid for are two different things.
                </p>
              </section>

              <section id="geumcheon-kalguksu" className="space-y-4 scroll-mt-24">
                <h2 className={h2Class}>5. Geumcheon Kalguksu: Writing My Name on a Paper List</h2>
                <p>
                  The simplest waiting system I encountered was at Geumcheon Kalguksu (
                  <span lang="ko">금천칼국수</span>), where I went for spicy jang kalguksu.
                </p>
                <ArticlePhoto
                  src="/images/travel/3-days-in-gangneung/geumcheon-jang-kalguksu.webp"
                  alt="A bowl of jang kalguksu at Geumcheon Kalguksu, with egg, seaweed flakes, and sesame seeds in an orange-red broth."
                  width={900}
                  height={1200}
                />
                <p>There was a waiting sheet at the entrance.</p>
                <p>
                  I wrote down my name and the number of people in my group. No phone number was
                  required.
                </p>
                <p>
                  Staff occasionally checked whether the people on the list were still nearby and
                  called their names when it was their turn.
                </p>
                <p>I waited around 20 minutes.</p>
                <p>
                  I liked how straightforward it was. There was no need to open an app, sign up for an
                  account, or wait for a phone notification.
                </p>
                <p>But you did need to stay close enough to hear your name.</p>
                <p>
                  For someone visiting without a Korean phone number, a system like this can be easier
                  to use.
                </p>
                <p>
                  That doesn&apos;t mean every restaurant accepts names written in English or follows
                  the same rules, so ask the staff if you&apos;re unsure.
                </p>
              </section>

              <section id="no-korean-phone-number" className="space-y-4 scroll-mt-24">
                <h2 className={h2Class}>6. What If You Don&apos;t Have a Korean Phone Number?</h2>
                <p>This is one of the biggest concerns for international visitors.</p>
                <p>
                  Some Korean waiting systems request a local phone number, especially when
                  notifications are sent through Korean messaging services.
                </p>
                <p>
                  But{" "}
                  <strong>
                    you don&apos;t necessarily need a Korean phone number to join every restaurant
                    waitlist.
                  </strong>
                </p>

                <h3 className={h3Class}>Try CATCHTABLE GLOBAL</h3>
                <p>CATCHTABLE GLOBAL is designed for international visitors.</p>
                <p>
                  According to the Korea Tourism Organization, you can register using Google, Apple, or
                  email without a Korean phone number.
                </p>
                <p>
                  Depending on the restaurant, its guide describes three options: reservations, remote
                  waiting, and on-site waiting.
                </p>
                <p>Here&apos;s how to check:</p>
                <ol className="list-decimal space-y-2 pl-6">
                  <li>Open CATCHTABLE GLOBAL and sign in.</li>
                  <li>
                    Search for the restaurant and open its detail page. Make sure it&apos;s the right
                    branch.
                  </li>
                  <li>
                    Look for the &quot;Reserve&quot; or &quot;Join Remote Waitlist&quot; button at the
                    bottom of the screen.
                  </li>
                  <li>
                    If you join the remote waitlist, the guide says you&apos;ll get a queue number by
                    email and can track your place in the app.
                  </li>
                  <li>Arrive at the restaurant in time for your turn.</li>
                </ol>
                <p>
                  Some restaurant reservations require a deposit, while CATCHTABLE GLOBAL&apos;s remote
                  waitlist does not. Always check the conditions before confirming.
                </p>
                <p>
                  Some restaurants only offer on-site waiting. In that case, the guide says you join the
                  waitlist on the restaurant&apos;s tablet after you arrive.
                </p>
                <p>
                  The guide doesn&apos;t explain how international visitors register on those tablets,
                  and I&apos;ve only used one with a Korean phone number. If you get stuck, ask a staff
                  member.
                </p>

                <h3 className={h3Class}>What if the restaurant uses another system?</h3>
                <p>
                  If a restaurant uses Tabling or asks for a Korean phone number you don&apos;t have,
                  ask whether staff can register you another way.
                </p>
                <p>There may be an on-site option, but it depends on the restaurant and its system.</p>
                <p>
                  Don&apos;t enter a random phone number just to complete registration. You could miss
                  your call or cause problems for another customer.
                </p>
                <p>
                  And if a restaurant uses a handwritten waiting list, ask whether you can register with
                  your name and party size.
                </p>
              </section>

              <section id="korean-phrases" className="space-y-4 scroll-mt-24">
                <h2 className={h2Class}>7. Useful Korean Phrases for Restaurant Waiting</h2>
                <p>These are short phrases you can show on your phone if you&apos;re unsure what to do.</p>
                <div className="space-y-5">
                  <p>
                    <strong lang="ko">웨이팅은 어떻게 하면 되나요?</strong>
                    <br />
                    How do I join the waiting list?
                  </p>
                  <p>
                    <strong lang="ko">한국 전화번호가 없는데 대기할 수 있을까요?</strong>
                    <br />
                    I don&apos;t have a Korean phone number. Can I still join the waitlist?
                  </p>
                  <p>
                    <strong lang="ko">이름이랑 인원수 적으면 되나요?</strong>
                    <br />
                    Should I write down my name and party size?
                  </p>
                  <p>
                    <strong lang="ko">앞에 몇 팀 정도 남았나요?</strong>
                    <br />
                    About how many groups are ahead of me?
                  </p>
                  <p>
                    <strong lang="ko">차례가 되면 어떻게 알려주시나요?</strong>
                    <br />
                    How will you let me know when it&apos;s my turn?
                  </p>
                </div>
                <p>A polite question is often more useful than guessing how a waiting system works.</p>
              </section>

              <section id="tips" className="space-y-4 scroll-mt-24">
                <h2 className={h2Class}>8. My Tips for Avoiding a Frustrating Wait</h2>
                <p>After those three waiting experiences in Gangneung, here&apos;s what I&apos;d tell a friend:</p>
                <ul className="list-disc space-y-2 pl-6">
                  <li>
                    <strong>Check before visiting.</strong>{" "}Look at the restaurant&apos;s app listing
                    or official social media for current instructions.
                  </li>
                  <li>
                    <strong>Understand what you&apos;re waiting for.</strong>{" "}Joining a table
                    waitlist is different from waiting for an order after payment.
                  </li>
                  <li>
                    <strong>Don&apos;t rely completely on estimates.</strong>{" "}A predicted waiting
                    time can change.
                  </li>
                  <li>
                    <strong>Ask about notifications.</strong>{" "}If you don&apos;t have a Korean phone
                    number or KakaoTalk, make sure there&apos;s another way to know when it&apos;s your
                    turn.
                  </li>
                  <li>
                    <strong>Stay nearby when necessary.</strong>{" "}This is especially important when
                    staff call names instead of sending notifications.
                  </li>
                  <li>
                    <strong>Leave room in your schedule.</strong>{" "}Popular food stops can take much
                    longer than expected.
                  </li>
                </ul>
              </section>

              <section id="final-thoughts" className="space-y-4 scroll-mt-24">
                <h2 className={h2Class}>Final Thoughts: There&apos;s No Single Way to Wait in Korea</h2>
                <p>At Donghwa Garden, I could follow my place in a digital queue.</p>
                <p>
                  At Toetmaru, I waited for a drink after ordering, without knowing exactly how much
                  time was left.
                </p>
                <p>
                  At Geumcheon Kalguksu, all I needed was my name and party size on a sheet of paper.
                </p>
                <p>Three places, three different experiences.</p>
                <p>
                  If you&apos;re visiting Korea for the first time, remember this:{" "}
                  <strong>
                    check the waiting method before assuming you need an app or a Korean phone number.
                  </strong>
                </p>
                <p>And if you&apos;re not sure what to do, ask.</p>
                <p>Sometimes that&apos;s the easiest way to get one step closer to a good meal.</p>
              </section>

              <section id="more" className="space-y-4 border-t border-[var(--border)] pt-9 scroll-mt-24">
                <p className="text-sm italic leading-7 text-[var(--muted)] md:text-base">
                  Personal experience: Gangneung, September 11–13, 2026. CATCHTABLE GLOBAL details
                  checked against VISITKOREA&apos;s guide (last updated June 2026) on November 28, 2026.
                  Waiting procedures and app features may change.
                </p>
                <p>
                  <strong>More from HAEMIL</strong>
                </p>
                <p>
                  Read my{" "}
                  <Link href="/travel/3-days-in-gangneung" className={inlineLinkClass}>
                    real three-day Gangneung travel diary
                  </Link>
                  , with food experiences, photos, and the long waits I encountered.
                </p>
                <p>
                  For more everyday restaurant tips, see{" "}
                  <Link href="/food/how-to-order-food-in-korea" className={inlineLinkClass}>
                    How to Order Food in Korea
                  </Link>
                  . Once you&apos;re seated,{" "}
                  <Link href="/food/how-to-order-at-a-korean-restaurant" className={inlineLinkClass}>
                    What to Expect at a Korean Restaurant
                  </Link>{" "}
                  covers banchan, calling staff, and paying.
                </p>
                <p>
                  <strong>Official reference:</strong>{" "}
                  <a
                    href={visitKoreaGuideUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={inlineLinkClass}
                  >
                    VISITKOREA (Korea Tourism Organization) — CATCHTABLE guide
                  </a>
                  .
                </p>
              </section>
            </div>
          </article>
        </div>
      </main>
    </>
  );
}
