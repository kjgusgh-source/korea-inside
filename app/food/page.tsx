import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import SiteHeader from "../../components/SiteHeader";
import { getPostsByCategory } from "../../lib/posts";
import { STANDALONE_FOOD_GUIDES } from "../../lib/standaloneGuides";

export const metadata: Metadata = {
  title: "Food in Korea",
  description:
    "Simple HAEMIL food guides for understanding what to eat in Korea, where certain dishes feel local, and how to order without turning every meal into homework.",
  alternates: {
    canonical: "/food",
  },
  openGraph: {
    title: "Food in Korea | HAEMIL",
    description:
      "Simple HAEMIL food guides for understanding what to eat in Korea, where certain dishes feel local, and how to order without turning every meal into homework.",
    type: "website",
  },
};

function getPostAccent(category: string) {
  if (category === "travel" || category === "food") {
    return "var(--celadon)";
  }

  return "var(--accent)";
}

export default function FoodPage() {
  const foodPosts = getPostsByCategory("food");
  const foodGuides = [
    ...STANDALONE_FOOD_GUIDES.map((guide) => ({
      id: guide.id,
      category: guide.category,
      categoryLabel: guide.categoryLabel,
      title: guide.title,
      description: guide.description,
      href: guide.href,
      readingTime: guide.readingTime,
    })),
    ...foodPosts.map((post) => ({
      id: String(post.id),
      category: post.category,
      categoryLabel: post.categoryLabel,
      title: post.title,
      description: post.description,
      href: `/${post.categorySlug}/${post.slug}`,
      readingTime: post.readingTime,
    })),
  ];

  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <section className="mx-auto max-w-6xl px-5 py-6 md:px-8">
        <SiteHeader />

        <section className="relative mt-8 overflow-hidden rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-6 md:p-10">
          <div className="absolute right-6 top-6 text-7xl font-semibold text-[var(--celadon)] opacity-10">
            F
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
                Food
              </p>

              <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
                Food in Korea
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-[var(--muted)] md:text-lg">
                Simple HAEMIL food guides for understanding what to eat in
                Korea, where certain dishes feel local, and how to order
                without turning every meal into homework.
              </p>

              <p className="mt-5 max-w-2xl text-base leading-8 text-[var(--muted)]">
                Start here when you want Korean food to feel less confusing.
                HAEMIL food guides explain local dishes, common eating
                situations, and the small details that help a meal make
                sense.
              </p>
            </div>

            <div
              aria-hidden="true"
              className="relative mx-auto mt-8 h-[160px] w-[220px] md:mx-0 md:mt-0 md:h-[190px] md:w-[260px] md:shrink-0"
            >
              <div className="absolute inset-0 overflow-hidden rounded-2xl border border-[var(--border)] shadow-md">
                <Image
                  src="/images/food/떡볶이.png"
                  alt=""
                  fill
                  sizes="(max-width: 767px) 220px, 260px"
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-5 -left-5 hidden h-[100px] w-[130px] rotate-3 overflow-hidden rounded-2xl border border-[var(--border)] shadow-md md:block">
                <Image
                  src="/images/food/비빔밥.png"
                  alt=""
                  fill
                  sizes="130px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="mt-12 pb-8">
          <p className="mb-8 text-sm font-semibold uppercase tracking-[0.25em] text-[var(--gold)]">
            Food guides
          </p>

          <div className="grid gap-4 md:grid-cols-2">
            {foodGuides.map((guide) => (
              <Link
                key={guide.id}
                href={guide.href}
                className="rounded-[1.5rem] border border-[var(--border)] bg-[var(--card)] p-5 transition hover:-translate-y-1 hover:shadow-lg hover:shadow-[var(--shadow)]"
              >
                <div className="mb-4 flex flex-wrap items-center gap-3 text-sm">
                  <span style={{ color: getPostAccent(guide.category) }}>
                    {guide.categoryLabel}
                  </span>
                  <span className="text-[var(--muted)]">{guide.readingTime}</span>
                </div>

                <h3 className="text-2xl font-semibold leading-tight">
                  {guide.title}
                </h3>

                <p className="mt-4 leading-7 text-[var(--muted)]">
                  {guide.description}
                </p>

                <p className="mt-6 text-sm font-semibold text-[var(--accent)]">
                  Read guide →
                </p>
              </Link>
            ))}
          </div>
        </section>
      </section>
    </main>
  );
}
