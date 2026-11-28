import Link from "next/link";
import { Fragment, type JSX, type ReactNode } from "react";
import SiteHeader from "../../components/SiteHeader";
import ArticlePhoto, { type ArticlePhotoLayout } from "../../components/ArticlePhoto";
import { LOCALES, type LocaleCode, type LocaleTypography } from "./locales";
import { parseUnitText, validateTranslation } from "./validateTranslation.mjs";

/*
 * HAEMIL i18n — renders a schemaVersion 2 translation as React elements.
 *
 * The English source structure (tags, classes, link targets) is trusted and
 * comes from the extracted source file. Translations only supply text for
 * units that passed validation. Text is always passed to React as a string,
 * so it is escaped; translated HTML is never inserted.
 */

type Attrs = Record<string, unknown>;

type SourceUnit = {
  id: string;
  kind: string;
  tag: string;
  text: string;
  attrs?: Attrs;
  placeholders?: Record<string, { tag: string; attrs: Attrs }>;
  hash: string;
  translate: boolean;
  protect?: string[];
};

type StructureNode = {
  fragment?: boolean;
  element?: string;
  component?: string;
  list?: string;
  attrs?: Attrs;
  attributeUnits?: Record<string, string>;
  unit?: string;
  children?: StructureNode[];
};

export type SourceDocument = {
  schemaVersion: number;
  sourcePath: string;
  units: SourceUnit[];
  structure: StructureNode;
};

export type TranslationDocument = {
  schemaVersion: number;
  sourcePath: string;
  locale: string;
  status: string;
  units: { id: string; sourceHash: string; text: string }[];
};

/**
 * UI strings shown around translated content (not article text).
 * - preview*: notice for a translation that is not public (drafts on Preview).
 * - published*: notice for a translation that passed the publish policy. It
 *   says that the page is a translation of the English article and how it was
 *   checked; it must not claim a quality or native review that did not happen.
 */
export type PreviewUiStrings = {
  previewLabel: string;
  previewBody: string;
  publishedLabel: string;
  publishedBody: string;
  englishOriginal: string;
  englishLinkBadge: string;
  englishLinkHidden: string;
};
export type TranslationUiStrings = PreviewUiStrings;

/** Which notice a translated page shows. */
export type NoticeKind = "preview" | "published";

/**
 * Japanese UI strings used around translated content (not article text).
 * The published* strings are a candidate the owner is reviewing for the
 * Sunbae noindex pilot (docs/i18n/ja-editorial-review.md); they are not
 * approved copy yet. They say the translation was made with AI and that no
 * native Japanese speaker has checked it (0 native reviews). They apply to
 * every published Japanese page, so they must be revisited before a page
 * with a native review is published.
 */
export const JA_UI: PreviewUiStrings = {
  previewLabel: "確認用プレビュー（下書き）",
  previewBody:
    "この日本語版は確認用の下書きで、一般には公開していません。サイトのメニューとフッター、「EN」の印が付いたリンクの移動先は英語のページです。",
  publishedLabel: "この記事は英語版からの翻訳です",
  publishedBody:
    "HAEMILの英語記事を、AIを使って日本語に翻訳・編集しました。日本語を母語とする人による確認は行っていません。メニューやフッター、「EN」が付いたリンクは、英語のページにつながります。",
  englishOriginal: "英語の原文を読む",
  englishLinkBadge: "EN",
  englishLinkHidden: "（英語のページ）",
};

/**
 * Preview UI strings per locale. Only locales listed here can render a
 * preview page. Chinese and Spanish strings are not written yet.
 */
export const PREVIEW_UI: Readonly<Partial<Record<LocaleCode, PreviewUiStrings>>> = Object.freeze({
  ja: JA_UI,
});

type Ui = PreviewUiStrings;

type Typography = LocaleTypography;

const NO_TYPOGRAPHY: Typography = { emphasisClassName: "", classReplacements: {} };

/**
 * Presentation adjustments for a locale, from the shared locale settings.
 * The English source classes are not changed; these are applied while
 * rendering the translated page.
 */
export function typographyFor(locale: LocaleCode): Typography {
  return LOCALES[locale].typography ?? NO_TYPOGRAPHY;
}

/**
 * Japanese adjustments (kept as a named export for existing callers):
 * - Italic is weak for Japanese text, so <em> stays <em> but is shown bold.
 * - Wide letter-spacing from the English kicker is reduced for Japanese.
 */
export const JA_TYPOGRAPHY: Typography = typographyFor("ja");

function adjustClassName(className: string | undefined, typography: Typography): string | undefined {
  if (!className) return className;
  return className
    .split(/\s+/)
    .map((name) => typography.classReplacements[name] ?? name)
    .join(" ");
}

function joinClassNames(...names: (string | undefined)[]): string | undefined {
  const joined = names.filter(Boolean).join(" ");
  return joined || undefined;
}

const ELEMENTS = new Set([
  "main", "div", "article", "header", "section", "aside", "p", "h1", "h2", "h3",
  "table", "caption", "thead", "tbody", "tr", "th", "td", "ul", "ol", "li", "span", "a",
  "figure", "iframe",
]);
const INLINE_ELEMENTS = new Set(["em", "strong", "a", "span"]);
const ELEMENT_ATTRIBUTES = new Set(["className", "id", "scope", "aria-label", "aria-labelledby", "href", "target", "rel"]);
// Video embeds: only privacy-enhanced YouTube embeds, with a fixed set of attributes.
const IFRAME_ATTRIBUTES = new Set(["src", "title", "loading", "allow", "referrerPolicy", "allowFullScreen"]);
const IFRAME_SRC = /^https:\/\/www\.youtube-nocookie\.com\/embed\/[A-Za-z0-9_-]{6,32}$/;
const IFRAME_LOADING = new Set(["lazy", "eager"]);
const IFRAME_REFERRER = new Set(["strict-origin-when-cross-origin", "no-referrer"]);
// Photos: site images only, rendered by the shared ArticlePhoto component.
const PHOTO_SRC = /^\/images\/[a-z0-9][a-z0-9/_-]*\.(?:webp|jpe?g|png|avif)$/;
const PHOTO_LAYOUTS = new Set<ArticlePhotoLayout>(["single", "pair", "cover"]);
const LANG_CODE = /^[a-z]{2,3}(?:-[A-Za-z0-9]{2,8})*$/;
const HANGUL = /[\uac00-\ud7a3]/;

export class TranslationValidationError extends Error {}

export type PreparedTranslation = {
  source: SourceDocument;
  texts: Map<string, string>;
  title: string;
  description: string;
};

/**
 * Validate a translation and return the texts that may be rendered.
 * Throws when any unit fails, so a broken translation is never shown.
 */
export function prepareTranslation(
  source: SourceDocument,
  translation: TranslationDocument,
  options: { locale: string; allowedStatuses: string[] },
): PreparedTranslation {
  const result = validateTranslation(source, translation, options);
  if (!result.ok) {
    const list = result.errors.map((e) => `${e.id}: ${e.problem}`).join("\n");
    throw new TranslationValidationError(`Translation for ${source.sourcePath} (${options.locale}) failed validation:\n${list}`);
  }
  const meta = (tag: string) => {
    const unit = source.units.find((u) => u.kind === "meta" && u.tag === tag);
    const text = unit ? result.texts.get(unit.id) : undefined;
    if (!text) throw new TranslationValidationError(`missing translated metadata: ${tag}`);
    return text;
  };
  return { source, texts: result.texts, title: meta("title"), description: meta("description") };
}

function isInternal(href: string) {
  return href.startsWith("/") && !href.startsWith("//");
}

function checkedHref(href: unknown): string {
  if (typeof href !== "string") throw new TranslationValidationError("link without href");
  if (isInternal(href) || /^https:\/\//.test(href)) return href;
  throw new TranslationValidationError(`link target not allowed: ${href}`);
}

function EnglishMark({ ui }: { ui: Ui }) {
  return (
    <>
      <span
        aria-hidden="true"
        className="ml-1 inline-block rounded border border-[var(--border)] px-1 align-middle text-[0.62em] font-semibold leading-tight tracking-normal text-[var(--muted)] no-underline"
      >
        {ui.englishLinkBadge}
      </span>
      <span className="sr-only">{ui.englishLinkHidden}</span>
    </>
  );
}

type Context = {
  source: SourceDocument;
  units: Map<string, SourceUnit>;
  texts: Map<string, string>;
  ui: Ui;
  typography: Typography;
  localizedPaths: Map<string, string>;
  afterComponent: Record<string, ReactNode>;
  articleEnd?: ReactNode;
};

/** Render a link. Internal links without a page in this language are marked as English. */
function renderLink(attrs: Attrs, children: ReactNode, key: string, ctx: Context) {
  const href = checkedHref(attrs.href);
  const className = typeof attrs.className === "string" ? attrs.className : undefined;
  if (isInternal(href)) {
    const localized = ctx.localizedPaths.get(href);
    if (localized) {
      return <Link key={key} href={localized} className={className}>{children}</Link>;
    }
    return (
      <Link key={key} href={href} hrefLang="en" className={className}>
        {children}
        <EnglishMark ui={ctx.ui} />
      </Link>
    );
  }
  const target = attrs.target === "_blank" ? "_blank" : undefined;
  const rel = typeof attrs.rel === "string" ? attrs.rel : target ? "noopener noreferrer" : undefined;
  return <a key={key} href={href} className={className} target={target} rel={rel}>{children}</a>;
}

function renderText(unit: SourceUnit, text: string, ctx: Context): ReactNode {
  const { nodes, errors } = parseUnitText(text);
  if (errors.length) throw new TranslationValidationError(`${unit.id}: ${errors.join("; ")}`);
  const walk = (list: ReturnType<typeof parseUnitText>["nodes"], path: string): ReactNode[] =>
    list.map((node, i) => {
      const key = `${path}.${i}`;
      if (node.type === "text") return <Fragment key={key}>{node.value}</Fragment>;
      const def = unit.placeholders?.[node.name];
      if (!def || !INLINE_ELEMENTS.has(def.tag)) throw new TranslationValidationError(`${unit.id}: placeholder ${node.name} not allowed`);
      const inner = walk(node.children, key);
      if (def.tag === "a") return renderLink(def.attrs, inner, key, ctx);
      const className = adjustClassName(typeof def.attrs.className === "string" ? def.attrs.className : undefined, ctx.typography);
      // A language code is kept on span and strong placeholders (e.g. Korean phrases); anything else is dropped.
      const lang = typeof def.attrs.lang === "string" && LANG_CODE.test(def.attrs.lang) ? def.attrs.lang : undefined;
      if (def.tag === "span") {
        return <span key={key} className={className} lang={lang}>{inner}</span>;
      }
      return def.tag === "em"
        ? <em key={key} className={joinClassNames(className, ctx.typography.emphasisClassName)}>{inner}</em>
        : <strong key={key} className={className} lang={lang}>{inner}</strong>;
    });
  return walk(nodes, unit.id);
}

function unitText(id: string, ctx: Context): { unit: SourceUnit; text: string; kept: boolean } {
  const unit = ctx.units.get(id);
  if (!unit) throw new TranslationValidationError(`unknown unit ${id}`);
  if (!unit.translate) return { unit, text: unit.text, kept: true };
  const text = ctx.texts.get(id);
  if (text === undefined) throw new TranslationValidationError(`no validated translation for ${id}`);
  return { unit, text, kept: false };
}

/** A privacy-enhanced YouTube embed. Anything else is rejected. */
function renderIframe(attrs: Attrs, key: string) {
  const { src, title, loading, allow, referrerPolicy, allowFullScreen, className } = attrs;
  if (typeof src !== "string" || !IFRAME_SRC.test(src)) throw new TranslationValidationError(`iframe src not allowed: ${String(src)}`);
  if (typeof title !== "string" || !title.trim()) throw new TranslationValidationError("iframe without a title");
  if (loading !== undefined && !(typeof loading === "string" && IFRAME_LOADING.has(loading))) throw new TranslationValidationError("iframe loading not allowed");
  if (referrerPolicy !== undefined && !(typeof referrerPolicy === "string" && IFRAME_REFERRER.has(referrerPolicy))) throw new TranslationValidationError("iframe referrerPolicy not allowed");
  if (allow !== undefined && (typeof allow !== "string" || /autoplay/.test(allow))) throw new TranslationValidationError("iframe allow not allowed");
  if (allowFullScreen !== undefined && allowFullScreen !== true) throw new TranslationValidationError("iframe allowFullScreen not allowed");
  return (
    <iframe
      key={key}
      className={typeof className === "string" ? className : undefined}
      src={src}
      title={title}
      loading={loading as "lazy" | "eager" | undefined}
      allow={allow as string | undefined}
      referrerPolicy={referrerPolicy as "strict-origin-when-cross-origin" | "no-referrer" | undefined}
      allowFullScreen={allowFullScreen === true ? true : undefined}
    />
  );
}

/** A site photo rendered by the shared ArticlePhoto component, with a translated alt. */
function renderArticlePhoto(node: StructureNode, key: string, ctx: Context) {
  const attrs = node.attrs ?? {};
  for (const name of Object.keys(attrs)) {
    if (!["src", "alt", "width", "height", "layout"].includes(name)) throw new TranslationValidationError(`ArticlePhoto attribute not allowed: ${name}`);
  }
  const { src, width, height, layout } = attrs;
  if (typeof src !== "string" || !PHOTO_SRC.test(src)) throw new TranslationValidationError(`ArticlePhoto src not allowed: ${String(src)}`);
  if (!Number.isInteger(width) || !Number.isInteger(height) || (width as number) <= 0 || (height as number) <= 0) throw new TranslationValidationError("ArticlePhoto needs integer width and height");
  if (layout !== undefined && !(typeof layout === "string" && PHOTO_LAYOUTS.has(layout as ArticlePhotoLayout))) throw new TranslationValidationError(`ArticlePhoto layout not allowed: ${String(layout)}`);
  const altId = node.attributeUnits?.alt;
  if (!altId) throw new TranslationValidationError("ArticlePhoto without an alt text");
  const alt = unitText(altId, ctx).text;
  return <ArticlePhoto key={key} src={src} alt={alt} width={width as number} height={height as number} layout={layout as ArticlePhotoLayout | undefined} />;
}

function renderNode(node: StructureNode, key: string, ctx: Context): ReactNode {
  if (node.fragment || node.list) {
    return <Fragment key={key}>{(node.children ?? []).map((child, i) => renderNode(child, `${key}.${i}`, ctx))}</Fragment>;
  }
  if (node.component) {
    if (node.component === "JsonLd") return null; // structured data is not generated for translations yet
    if (node.component === "SiteHeader") {
      return (
        <Fragment key={key}>
          <div lang="en" className="contents"><SiteHeader /></div>
          {ctx.afterComponent.SiteHeader}
        </Fragment>
      );
    }
    if (node.component === "ArticlePhoto") return renderArticlePhoto(node, key, ctx);
    throw new TranslationValidationError(`component not supported: ${node.component}`);
  }
  const tag = node.element;
  if (!tag || !ELEMENTS.has(tag)) throw new TranslationValidationError(`element not allowed: ${String(tag)}`);
  const attrs: Attrs = {};
  for (const [name, value] of Object.entries(node.attrs ?? {})) {
    if (tag === "iframe" && IFRAME_ATTRIBUTES.has(name)) {
      attrs[name] = value;
      continue;
    }
    if (!ELEMENT_ATTRIBUTES.has(name)) throw new TranslationValidationError(`attribute not allowed: ${tag}@${name}`);
    if (typeof value === "string") attrs[name] = name === "className" ? adjustClassName(value, ctx.typography) : value;
  }
  for (const [name, id] of Object.entries(node.attributeUnits ?? {})) {
    attrs[name] = unitText(id, ctx).text;
  }

  let children: ReactNode;
  if (node.unit) {
    const { unit, text, kept } = unitText(node.unit, ctx);
    if (kept && HANGUL.test(text)) attrs.lang = "ko";
    children = renderText(unit, text, ctx);
  } else {
    children = (node.children ?? []).map((child, i) => renderNode(child, `${key}.${i}`, ctx));
    // Optional block after the last child of the article (outside the translated units).
    if (tag === "article" && ctx.articleEnd) children = [...(children as ReactNode[]), <Fragment key={`${key}.end`}>{ctx.articleEnd}</Fragment>];
  }

  if (tag === "a") return renderLink(attrs, children, key, ctx);
  if (tag === "iframe") return renderIframe(attrs, key);
  const { className, id, scope, rel, target, lang } = attrs as Record<string, string | undefined>;
  const props: Record<string, unknown> = { key, className, id, scope, rel, target, lang };
  if (attrs["aria-label"]) props["aria-label"] = attrs["aria-label"];
  if (attrs["aria-labelledby"]) props["aria-labelledby"] = attrs["aria-labelledby"];
  const Tag = tag as keyof JSX.IntrinsicElements;
  return <Tag {...props}>{children}</Tag>;
}

/**
 * Notice shown above translated content. "preview" for a translation that is
 * not public, "published" for one that passed the publish policy. Both link
 * to the English original.
 *
 * The label and link colors mix the brand color with --text so that they reach
 * 4.5:1 on --card in both themes. The link changes color on hover instead of
 * fading, so the link and its "EN" mark keep 4.5:1 there too. This applies to
 * the notice only; the site color variables are unchanged.
 */
export function TranslationNotice({ englishPath, ui = JA_UI, kind }: { englishPath: string; ui?: Ui; kind: NoticeKind }) {
  const label = kind === "published" ? ui.publishedLabel : ui.previewLabel;
  const body = kind === "published" ? ui.publishedBody : ui.previewBody;
  return (
    <aside
      aria-label={label}
      data-notice={kind}
      className="rounded-2xl border border-[var(--gold)] bg-[var(--card)] px-5 py-4 text-sm leading-7 text-[var(--text)] md:px-6"
    >
      <p className="font-semibold text-[color-mix(in_srgb,var(--gold)_60%,var(--text))]">{label}</p>
      <p className="mt-1 text-[var(--muted)]">{body}</p>
      <p className="mt-2">
        <Link href={englishPath} hrefLang="en" className="font-semibold text-[color-mix(in_srgb,var(--accent)_75%,var(--text))] underline underline-offset-4 hover:text-[var(--text)]">
          {ui.englishOriginal}
          <EnglishMark ui={ui} />
        </Link>
      </p>
    </aside>
  );
}

/** Notice for a translation that is not public (kept for existing callers). */
export function PreviewNotice({ englishPath, ui = JA_UI }: { englishPath: string; ui?: Ui }) {
  return <TranslationNotice englishPath={englishPath} ui={ui} kind="preview" />;
}

export default function TranslatedPage({
  prepared,
  ui = JA_UI,
  typography = JA_TYPOGRAPHY,
  localizedPaths = new Map(),
  afterComponent = {},
  articleEnd,
}: {
  prepared: PreparedTranslation;
  ui?: Ui;
  typography?: Typography;
  localizedPaths?: Map<string, string>;
  afterComponent?: Record<string, ReactNode>;
  /** Rendered once, after the last child of the article element. */
  articleEnd?: ReactNode;
}) {
  const ctx: Context = {
    source: prepared.source,
    units: new Map(prepared.source.units.map((u) => [u.id, u])),
    texts: prepared.texts,
    ui,
    typography,
    localizedPaths,
    afterComponent,
    articleEnd,
  };
  return <>{renderNode(prepared.source.structure, "root", ctx)}</>;
}
