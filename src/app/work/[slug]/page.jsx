import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Reveal from "../../components/Reveal";
import SiteFooter from "../../components/SiteFooter";
import SiteNav from "../../components/SiteNav";
import { caseStudies, getProjectBySlug } from "../../data/projects";
import { site, siteUrl } from "../../site-config";

export function generateStaticParams() {
  return caseStudies.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project || !project.caseStudy) return {};

  const title = `${project.title} — Case study | ${site.name}`;
  const description = project.summary;
  const url = `/work/${project.slug}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title,
      description,
      url,
      siteName: site.name,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

function Figure({ image }) {
  const isMobile = image.orientation === "mobile";
  return (
    <figure>
      <a
        href={image.src}
        target="_blank"
        rel="noopener noreferrer"
        className="group block overflow-hidden border border-line bg-surface transition-colors hover:border-line-strong"
      >
        <span
          className={`relative block w-full ${
            isMobile ? "aspect-[9/18]" : "aspect-[16/10]"
          }`}
        >
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes={
              isMobile
                ? "(max-width: 640px) 45vw, 22vw"
                : "(max-width: 768px) 100vw, 45vw"
            }
            className="object-cover object-top"
          />
        </span>
        <span className="sr-only"> (opens the full screenshot in a new tab)</span>
      </a>
      <figcaption className="mono mt-2 text-[0.72rem] leading-snug text-ink-faint">
        {image.caption}
      </figcaption>
    </figure>
  );
}

function CaseStudyImages({ images }) {
  const wide = images.filter((i) => i.orientation !== "mobile");
  const mobile = images.filter((i) => i.orientation === "mobile");
  return (
    <div className="space-y-10">
      {wide.length > 0 && (
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {wide.map((img) => (
            <Figure key={img.src} image={img} />
          ))}
        </div>
      )}
      {mobile.length > 0 && (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {mobile.map((img) => (
            <Figure key={img.src} image={img} />
          ))}
        </div>
      )}
    </div>
  );
}

function Field({ label, children }) {
  return (
    <div className="grid grid-cols-1 gap-2 border-b border-line py-6 sm:grid-cols-12 sm:gap-6">
      <h2 className="mono text-[0.72rem] uppercase tracking-[0.18em] text-ink-faint sm:col-span-3">
        {label}
      </h2>
      <div className="sm:col-span-9">{children}</div>
    </div>
  );
}

// Compact "at a glance" panel, styled to match the homepage results ledger.
function SummaryPanel({ project, cs }) {
  const rows = [
    ["Problem", cs.problem],
    ["My role", project.role],
    ["Outcome", cs.outcome],
  ];
  return (
    <div className="border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <span className="eyebrow">At a glance</span>
        <span className="mono text-[0.7rem] text-ink-faint">/ summary</span>
      </div>
      <dl>
        {rows.map(([label, value], i) => (
          <div
            key={label}
            className={`grid grid-cols-1 gap-1 px-5 py-4 sm:grid-cols-12 sm:gap-5 ${
              i !== rows.length - 1 ? "border-b border-line" : ""
            }`}
          >
            <dt className="mono text-[0.72rem] uppercase tracking-[0.18em] text-ink-faint sm:col-span-3">
              {label}
            </dt>
            <dd className="text-sm leading-relaxed text-ink sm:col-span-9">
              {value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export default async function CaseStudyPage({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project || !project.caseStudy) notFound();

  const cs = project.caseStudy;

  const allImages = project.images ?? [];
  const explicitlyFeatured = allImages.filter((i) => i.featured);
  const featuredImages = explicitlyFeatured.length
    ? explicitlyFeatured
    : allImages.slice(0, 6);
  const moreImages = explicitlyFeatured.length
    ? allImages.filter((i) => !i.featured)
    : allImages.slice(6);
  const moreLabel = `View more ${
    project.shortName ? `${project.shortName} ` : ""
  }screens`;

  const idx = caseStudies.findIndex((p) => p.slug === project.slug);
  const prev = idx > 0 ? caseStudies[idx - 1] : null;
  const next =
    idx >= 0 && idx < caseStudies.length - 1 ? caseStudies[idx + 1] : null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": `${siteUrl}/work/${project.slug}#case-study`,
    name: project.title,
    headline: `${project.title} — case study`,
    description: project.summary,
    url: `${siteUrl}/work/${project.slug}`,
    author: { "@id": `${siteUrl}/#person` },
    creator: { "@id": `${siteUrl}/#person` },
    keywords: project.stack.join(", "),
    isPartOf: { "@id": `${siteUrl}/#website` },
  };

  return (
    <div id="top" className="min-h-screen bg-paper text-ink">
      <SiteNav />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main id="main" tabIndex={-1} className="outline-none">
        {/* Header */}
        <section className="relative overflow-hidden border-b border-line pt-28 pb-14 sm:pt-32 sm:pb-16">
          <div
            className="pointer-events-none absolute inset-0 grid-paper opacity-60"
            aria-hidden="true"
          />
          <div className="relative mx-auto max-w-5xl px-5 sm:px-8">
            <Reveal>
              <Link
                href="/#work"
                className="link-accent mono inline-flex items-center gap-1 text-[0.78rem] text-ink-soft"
              >
                <span aria-hidden="true">←</span> Back to work
              </Link>
            </Reveal>

            <Reveal as="p" delay={40} className="eyebrow mt-8">
              Case study
              {project.flagshipKind ? ` · Flagship ${project.flagshipKind}` : ""}
            </Reveal>

            <Reveal
              as="h1"
              delay={80}
              className="display mt-4 text-[clamp(2rem,6vw,3.75rem)] text-ink"
            >
              {project.title}
            </Reveal>

            <Reveal
              as="p"
              delay={120}
              className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-soft"
            >
              {project.tagline}
            </Reveal>

            <Reveal
              delay={160}
              className="mono mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.8rem] text-ink-soft"
            >
              <span>{project.role}</span>
              <span aria-hidden="true" className="text-ink-faint">
                ·
              </span>
              <span>{project.period}</span>
            </Reveal>

            {project.links.length > 0 && (
              <Reveal delay={200} className="mt-7 flex flex-wrap gap-x-6 gap-y-2">
                {project.links.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-accent mono inline-flex items-center gap-1 text-[0.78rem] text-ink"
                  >
                    {l.label}
                    <span aria-hidden="true">↗</span>
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ))}
              </Reveal>
            )}
          </div>
        </section>

        {/* Snapshot + narrative — the story before the gallery */}
        <section className="py-14 sm:py-16">
          <div className="mx-auto max-w-5xl px-5 sm:px-8">
            <Reveal>
              <SummaryPanel project={project} cs={cs} />
            </Reveal>

            <Reveal as="div" className="mt-14 border-t border-line">
              <Field label="Overview">
                <p className="text-lg leading-relaxed text-ink-soft">
                  {cs.overview}
                </p>
              </Field>

              <Field label="Role & ownership">
                <p className="leading-relaxed text-ink-soft">
                  {cs.roleOwnership}
                </p>
              </Field>

              {cs.constraints && cs.constraints.length > 0 && (
                <Field label="Constraints">
                  <ul className="space-y-2">
                    {cs.constraints.map((c) => (
                      <li
                        key={c}
                        className="flex gap-3 leading-relaxed text-ink-soft"
                      >
                        <span aria-hidden="true" className="mono text-accent">
                          —
                        </span>
                        {c}
                      </li>
                    ))}
                  </ul>
                </Field>
              )}

              <Field label="Technical approach">
                <p className="leading-relaxed text-ink-soft">{cs.approach}</p>
              </Field>

              <Field label="Key decisions">
                <ul className="space-y-3">
                  {cs.decisions.map((d) => (
                    <li key={d} className="flex gap-3 leading-relaxed text-ink">
                      <span aria-hidden="true" className="mono text-accent">
                        +
                      </span>
                      {d}
                    </li>
                  ))}
                </ul>
              </Field>

              {cs.results && cs.results.length > 0 && (
                <Field label="Results">
                  <ul className="space-y-2">
                    {cs.results.map((r) => (
                      <li
                        key={r}
                        className="flex gap-3 leading-relaxed text-ink"
                      >
                        <span aria-hidden="true" className="mono text-accent">
                          +
                        </span>
                        {r}
                      </li>
                    ))}
                  </ul>
                </Field>
              )}
            </Reveal>
          </div>
        </section>

        {/* Screenshots — featured first, rest in an accessible disclosure */}
        {allImages.length > 0 && (
          <section className="border-t border-line py-14 sm:py-16">
            <div className="mx-auto max-w-5xl px-5 sm:px-8">
              <Reveal>
                <h2 className="eyebrow">Selected screens</h2>
                {cs.disclosure && (
                  <p className="mt-5 max-w-3xl border-l-2 border-accent bg-surface px-5 py-4 text-sm leading-relaxed text-ink-soft">
                    {cs.disclosure}
                  </p>
                )}
              </Reveal>

              <Reveal delay={60} className="mt-8">
                <CaseStudyImages images={featuredImages} />
              </Reveal>

              {moreImages.length > 0 && (
                <details className="group mt-10">
                  <summary className="mono inline-flex cursor-pointer list-none items-center gap-2 rounded-[3px] border border-line-strong px-4 py-2.5 text-[0.8rem] text-ink transition-colors hover:border-ink [&::-webkit-details-marker]:hidden">
                    <span
                      aria-hidden="true"
                      className="text-accent transition-transform duration-200 group-open:rotate-45"
                    >
                      +
                    </span>
                    {moreLabel}
                    <span className="text-ink-faint">({moreImages.length})</span>
                  </summary>
                  <div className="mt-8">
                    <CaseStudyImages images={moreImages} />
                  </div>
                </details>
              )}
            </div>
          </section>
        )}

        {/* Stack + navigation */}
        <section className="border-t border-line py-14 sm:py-16">
          <div className="mx-auto max-w-5xl px-5 sm:px-8">
            <Reveal>
              <h2 className="eyebrow">Stack</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((s) => (
                  <span key={s} className="tag">
                    {s}
                  </span>
                ))}
              </div>
            </Reveal>

            <Reveal
              as="nav"
              aria-label="Case study navigation"
              className="mt-12 grid grid-cols-1 gap-6 border-t border-line pt-8 sm:grid-cols-3 sm:items-start"
            >
              <div>
                {prev && (
                  <>
                    <span className="mono block text-[0.66rem] uppercase tracking-wider text-ink-faint">
                      Previous
                    </span>
                    <Link
                      href={`/work/${prev.slug}`}
                      aria-label={`Previous project: ${prev.title}`}
                      className="link-accent mono mt-1 inline-flex items-center gap-1 text-[0.82rem] text-ink"
                    >
                      <span aria-hidden="true">←</span> {prev.title}
                    </Link>
                  </>
                )}
              </div>

              <div className="sm:text-center">
                <Link
                  href="/#work"
                  className="mono text-[0.82rem] text-ink-soft transition-colors hover:text-ink"
                >
                  All work
                </Link>
              </div>

              <div className="sm:text-right">
                {next && (
                  <>
                    <span className="mono block text-[0.66rem] uppercase tracking-wider text-ink-faint">
                      Next
                    </span>
                    <Link
                      href={`/work/${next.slug}`}
                      aria-label={`Next project: ${next.title}`}
                      className="link-accent mono mt-1 inline-flex items-center gap-1 text-[0.82rem] text-ink sm:justify-end"
                    >
                      {next.title} <span aria-hidden="true">→</span>
                    </Link>
                  </>
                )}
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
