import Link from "next/link";
import { existsSync } from "node:fs";
import path from "node:path";
import PhotoCarousel from "./PhotoCarousel";
import JsonLd from "../JsonLd";
import { breadcrumbJsonLd } from "../../lib/seo";
import { PHONE, PHONE_HREF, WHATSAPP_HREF } from "../../lib/site";
import type { ContentSection, Faq } from "../../lib/seo-pages/types";

export type Crumb = { name: string; path: string };
export type LinkGroup = { title: string; links: { label: string; href: string }[] };

type Props = {
  kicker: string;
  h1: string;
  intro: string[];
  highlights?: string[];
  sections: ContentSection[];
  faqs?: Faq[];
  breadcrumbs: Crumb[];
  related?: LinkGroup[];
  jsonLd?: object[];
  /** Extra line under the H1, e.g. blog meta. */
  meta?: string;
  showCta?: boolean;
  /** Call-button numbers; defaults to the site phone. */
  phones?: string[];
  /** Closing CTA box copy. */
  cta?: { title: string; text: string };
  /** Photos shown under the intro; files missing from /public are skipped. */
  gallery?: GalleryItem[];
  /** WhatsApp link for the WhatsApp button (defaults to the site WhatsApp). */
  whatsappHref?: string;
  /** Photo shown beside the H1. When set, the page uses the photo layout (service pages). */
  heroImage?: { src: string; alt: string; fit?: "contain" };
};

/** Keeps only photos whose file exists in /public, so a missing upload never shows a broken image. */
type GalleryItem = { src: string; alt: string; poster?: boolean };
const existingPhotos = (items: GalleryItem[] = []) =>
  items.filter(
    (g, i) =>
      items.findIndex((x) => x.src === g.src) === i &&
      existsSync(path.join(process.cwd(), "public", g.src)),
  );

const slugify = (t: string) =>
  t.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const DASH = " — ";
const splitItem = (t: string) => {
  const i = t.indexOf(DASH);
  return i > 0 ? { title: t.slice(0, i), text: t.slice(i + DASH.length) } : null;
};

/** Bullets written as "Title — description" become cards; others a compact grid. */
function Bullets({ items, compact }: { items: string[]; compact?: boolean }) {
  const split = items.map(splitItem);
  if (!compact && split.every(Boolean)) {
    return (
      <div className="lp-cards">
        {split.map((c) => (
          <div key={c!.title} className="lp-card-item">
            <h3>{c!.title}</h3>
            <p>{c!.text}</p>
          </div>
        ))}
      </div>
    );
  }
  return (
    <ul className={compact ? "lp-sublist" : "lp-list"}>
      {items.map((b) => (
        <li key={b}>{b}</li>
      ))}
    </ul>
  );
}

type Block =
  | { kind: "section"; section: ContentSection }
  | { kind: "group"; sections: ContentSection[] };

/** Consecutive level-3 sections are grouped so they can sit side by side. */
function toBlocks(sections: ContentSection[]): Block[] {
  const out: Block[] = [];
  for (const s of sections) {
    const last = out[out.length - 1];
    if (s.level === 3) {
      if (last && last.kind === "group") last.sections.push(s);
      else out.push({ kind: "group", sections: [s] });
    } else out.push({ kind: "section", section: s });
  }
  return out;
}

const telHref = (p: string) => `tel:${p.replace(/[^+\d]/g, "")}`;

export default function LandingTemplate({
  kicker,
  h1,
  intro,
  highlights,
  sections,
  faqs,
  breadcrumbs,
  related,
  jsonLd = [],
  meta,
  showCta = true,
  phones,
  cta,
  gallery,
  whatsappHref = WHATSAPP_HREF,
  heroImage,
}: Props) {
  const callNumbers = phones && phones.length > 0 ? phones : [PHONE];
  const available = existingPhotos(gallery);
  const heroPhoto = heroImage && existingPhotos([heroImage]).length ? heroImage : undefined;
  const split = Boolean(heroPhoto);
  const bodyIntro = split ? intro.slice(1) : intro;
  const blocks = toBlocks(sections);

  // Pair the remaining photos with text sections (alternating sides). Sections whose
  // bullets render as cards keep the full width, so they are skipped.
  const sectionPhotos = available.filter((g) => !g.poster && g.src !== heroPhoto?.src);
  const posters = available.filter((g) => g.poster && g.src !== heroPhoto?.src);
  // Every photo of the page, hero first: both carousels show the same set.
  const carouselPhotos = [...(heroPhoto ? [heroPhoto] : []), ...sectionPhotos];
  const startAt = (src: string) => Math.max(0, carouselPhotos.findIndex((p) => p.src === src));

  const photoFor = new Map<string, { photo: GalleryItem; reverse: boolean }>();
  {
    let next = 0;
    let gap = 0;
    for (const b of blocks) {
      if (next >= sectionPhotos.length) break;
      if (b.kind !== "section") continue;
      const cards = !!b.section.bullets && b.section.bullets.every((x) => splitItem(x));
      if (cards || gap > 0) {
        gap = Math.max(0, gap - 1);
        continue;
      }
      photoFor.set(b.section.heading, { photo: sectionPhotos[next], reverse: next % 2 === 1 });
      next += 1;
      gap = 1; // leave at least one plain section between photo sections
    }
  }
  // Only the first photo beside the text is a carousel; later ones stay single photos.
  const firstPhotoSection = [...photoFor.keys()][0];
  const toc = sections.filter((s) => s.level !== 3);
  const showToc = toc.length >= 6;
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(breadcrumbs)} />
      {jsonLd.map((data, i) => (
        <JsonLd key={i} data={data} />
      ))}

      <section className={split ? "lp-hero lp-hero-split" : "lp-hero"}>
        <div className="lp-hero-inner">
          <div className="lp-hero-copy">
          <nav className="lp-crumbs" aria-label="Breadcrumb">
            {breadcrumbs.map((c, i) => (
              <span key={c.path}>
                {i > 0 && <span aria-hidden="true"> / </span>}
                {i < breadcrumbs.length - 1 ? (
                  <Link href={c.path}>{c.name}</Link>
                ) : (
                  <span aria-current="page">{c.name}</span>
                )}
              </span>
            ))}
          </nav>
          <div className="lp-kicker">{kicker}</div>
          <h1>{h1}</h1>
          {meta && <div className="lp-meta">{meta}</div>}
          {split && intro[0] && <p className="lp-hero-lead">{intro[0]}</p>}
          {showCta && (
            <div className="lp-actions">
              {callNumbers.map((p, i) => (
                <a key={p} href={i === 0 && !phones ? PHONE_HREF : telHref(p)} className={i === 0 ? "lp-btn lp-btn-primary" : "lp-btn lp-btn-ghost"}>
                  Call {p}
                </a>
              ))}
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="lp-btn lp-btn-ghost">
                WhatsApp Us
              </a>
            </div>
          )}
          </div>
          {heroPhoto && (
            <div className="lp-hero-media">
              <PhotoCarousel photos={carouselPhotos} eager />
            </div>
          )}
        </div>
      </section>

      <div className="lp-body">
        <article className="lp-main">
          {bodyIntro.length > 0 && (
            <div className="lp-intro">
              {bodyIntro.map((p, i) => (
                <p key={i} className={i === 0 ? "lp-lead" : undefined}>
                  {p}
                </p>
              ))}
            </div>
          )}

          {highlights && highlights.length > 0 && (
            highlights.every((h) => splitItem(h)) ? (
              <div className="lp-stats">
                {highlights.map((h) => {
                  const c = splitItem(h)!;
                  return (
                    <div key={h} className="lp-stat">
                      <div className="lp-stat-title">{c.title}</div>
                      <div className="lp-stat-text">{c.text}</div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <ul className="lp-chips">
                {highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            )
          )}

          {blocks.map((b) =>
            b.kind === "section" ? (
              photoFor.has(b.section.heading) ? (
                <section
                  key={b.section.heading}
                  id={slugify(b.section.heading)}
                  className={`lp-section lp-split${photoFor.get(b.section.heading)!.reverse ? " lp-split-rev" : ""}`}
                >
                  <div className="lp-split-text">
                    <h2>{b.section.heading}</h2>
                    {b.section.paragraphs?.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                    {b.section.bullets && <Bullets items={b.section.bullets} />}
                  </div>
                  <figure className="lp-split-media">
                    {b.section.heading === firstPhotoSection ? (
                      <PhotoCarousel photos={carouselPhotos} start={startAt(photoFor.get(b.section.heading)!.photo.src)} />
                    ) : (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={photoFor.get(b.section.heading)!.photo.src} alt={photoFor.get(b.section.heading)!.photo.alt} loading="lazy" />
                    )}
                  </figure>
                </section>
              ) : (
                <section key={b.section.heading} id={slugify(b.section.heading)} className="lp-section">
                  <h2>{b.section.heading}</h2>
                  {b.section.paragraphs?.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                  {b.section.bullets && <Bullets items={b.section.bullets} />}
                </section>
              )
            ) : (
              <div key={b.sections[0].heading} className="lp-subgrid">
                {b.sections.map((s) => (
                  <div key={s.heading} className="lp-subcard">
                    <h3>{s.heading}</h3>
                    {s.paragraphs?.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                    {s.bullets && <Bullets items={s.bullets} compact />}
                  </div>
                ))}
              </div>
            )
          )}

          {posters.length > 0 && (
            <section className="lp-section lp-posters-wrap" aria-label="Service highlights">
              <h2>Service highlights</h2>
              <div className="lp-posters">
                {posters.map((g) => (
                  <figure key={g.src} className="lp-poster">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={g.src} alt={g.alt} loading="lazy" />
                  </figure>
                ))}
              </div>
            </section>
          )}

          {faqs && faqs.length > 0 && (
            <section className="lp-section">
              <h2>Frequently asked questions</h2>
              <div className="lp-faqs">
                {faqs.map((f) => (
                  <details key={f.q} className="lp-faq">
                    <summary>{f.q}</summary>
                    <p>{f.a}</p>
                  </details>
                ))}
              </div>
            </section>
          )}

          {showCta && (
            <div className="lp-cta">
              <div>
                <h2>{cta?.title ?? "Need a solar inverter repaired?"}</h2>
                <p>
                  {cta?.text ??
                    "Share your inverter brand, model and error code — our technicians will guide you and share an estimate before any repair starts."}
                </p>
              </div>
              <div className="lp-actions">
                <a href={phones ? telHref(callNumbers[0]) : PHONE_HREF} className="lp-btn lp-btn-primary">
                  Call {callNumbers[0]}
                </a>
                <Link href="/contact" className="lp-btn lp-btn-outline">
                  Contact Us
                </Link>
              </div>
            </div>
          )}
        </article>

        {related && related.length > 0 && (
          <aside className="lp-aside">
            {related.map((group) => (
              <div key={group.title} className="lp-aside-card">
                <h3>{group.title}</h3>
                <ul>
                  {group.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href}>{l.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            {showToc && (
              <nav className="lp-aside-card lp-toc" aria-label="On this page">
                <h3>On this page</h3>
                <ul>
                  {toc.map((s) => (
                    <li key={s.heading}>
                      <a href={`#${slugify(s.heading)}`}>{s.heading}</a>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
          </aside>
        )}
      </div>
    </>
  );
}
