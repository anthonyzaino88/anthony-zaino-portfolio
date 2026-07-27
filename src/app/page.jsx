import Link from "next/link";
import Reveal from "./components/Reveal";
import SiteFooter from "./components/SiteFooter";
import SiteNav from "./components/SiteNav";
import { site } from "./site-config";
import {
  additionalProjects,
  featuredProjects,
  flagshipProjects,
  primaryProjects,
} from "./data/projects";

const results = [
  { value: "6+ yrs", label: "Building production websites" },
  { value: "3 yrs", label: "In-house developer for the S&P US & Canada sites" },
  { value: "+80%", label: "Measured organic search visibility at S&P, over the period" },
  { value: "~90%", label: "Lower third-party API costs on Odds on Deck" },
];

const capabilities = [
  {
    heading: "Front-end development",
    items: [
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind",
      "Web Components",
    ],
  },
  {
    heading: "CMS & marketing websites",
    items: [
      "WordPress",
      "Elementor",
      "WPForms",
      "Yoast",
      "HubSpot CMS",
      "Landing pages",
      "Multilingual",
    ],
  },
  {
    heading: "Web content & digital branding",
    items: [
      "Web copywriting",
      "Content strategy",
      "Product messaging",
      "Landing-page copy",
      "Digital brand consistency",
      "Content architecture",
      "Technical content translation",
      "SEO content optimization",
    ],
  },
  {
    heading: "SEO, performance & analytics",
    items: [
      "Technical SEO",
      "Core Web Vitals",
      "Structured data",
      "Redirects",
      "GA4",
      "Tag Manager",
      "Search Console",
    ],
  },
  {
    heading: "Backend, APIs & data",
    items: [
      "Node.js",
      "REST APIs",
      "Supabase",
      "Firebase",
      "PostgreSQL",
      "Prisma",
      "IIS",
    ],
  },
  {
    heading: "AI-assisted development",
    items: [
      "Claude API",
      "Claude Code",
      "Model Context Protocol",
      "Agent Skills",
    ],
  },
];

// Verifiable Anthropic Academy course completions.
const coursework = [
  {
    code: "2026.05",
    title: "Building with the Claude API",
    verify: "https://verify.skilljar.com/c/69uq37ntm45b",
  },
  {
    code: "2026.05",
    title: "Claude Code in Action",
    verify: "https://verify.skilljar.com/c/69mpxpakw3wr",
  },
  {
    code: "2026.05",
    title: "Introduction to Model Context Protocol",
    verify: "https://verify.skilljar.com/c/x6s47f7hq7yg",
  },
  {
    code: "2026.04",
    title: "Introduction to Agent Skills",
    verify: "https://verify.skilljar.com/c/46infw4kyrtk",
  },
];

// Sequential numbering for the six primary projects.
const primaryIndex = new Map(
  primaryProjects.map((p, i) => [p.slug, String(i + 1).padStart(2, "0")])
);

function ExternalLink({ href, label }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="link-accent mono inline-flex items-center gap-1 text-[0.78rem] text-ink"
    >
      {label}
      <span aria-hidden="true">↗</span>
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

function CaseStudyLink({ project, label = "Read case study" }) {
  return (
    <Link
      href={`/work/${project.slug}`}
      className="link-accent mono inline-flex items-center gap-1 text-[0.78rem] text-ink"
    >
      {label}
      <span className="sr-only">: {project.title}</span>
      <span aria-hidden="true">→</span>
    </Link>
  );
}

function ProjectLinks({ project }) {
  return (
    <div className="flex flex-wrap gap-x-6 gap-y-2">
      {project.caseStudy && (
        <CaseStudyLink project={project} label="View case study" />
      )}
      {project.links.map((l) => (
        <ExternalLink key={l.href} href={l.href} label={l.label} />
      ))}
    </div>
  );
}

function SectionLabel({ code, children }) {
  return (
    <div className="flex items-baseline gap-3">
      <span className="mono text-[0.72rem] tracking-[0.2em] text-accent">
        {code}
      </span>
      <span className="eyebrow">{children}</span>
    </div>
  );
}

function FlagshipCard({ project }) {
  return (
    <Reveal as="article" className="work-row border border-line bg-surface">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="border-b border-line p-7 sm:p-9 lg:col-span-7 lg:border-b-0 lg:border-r">
          <div className="flex items-center gap-3">
            <span className="mono text-[0.72rem] text-ink-faint">
              {primaryIndex.get(project.slug)}
            </span>
            <span className="mono rounded-[3px] bg-accent/10 px-2 py-0.5 text-[0.68rem] uppercase tracking-wider text-accent">
              Flagship · {project.flagshipKind}
            </span>
          </div>
          <h3 className="work-title display mt-5 text-[clamp(1.8rem,4vw,2.75rem)] text-ink transition-colors">
            {project.title}
          </h3>
          <p className="mono mt-2 text-[0.8rem] text-ink-soft">
            {project.role} · {project.period}
          </p>
          <p className="mt-5 max-w-md text-base leading-relaxed text-ink-soft">
            {project.summary}
          </p>
          <div className="mt-7">
            <ProjectLinks project={project} />
          </div>
        </div>

        <div className="p-7 sm:p-9 lg:col-span-5">
          <span className="eyebrow">Highlights</span>
          <ul className="mt-4 space-y-3">
            {project.highlights.map((m) => (
              <li key={m} className="flex gap-3 text-sm leading-snug text-ink">
                <span aria-hidden="true" className="mono text-accent">
                  +
                </span>
                {m}
              </li>
            ))}
          </ul>
          <div className="mt-7 flex flex-wrap gap-2">
            {project.stack.map((s) => (
              <span key={s} className="tag">
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Reveal>
  );
}

function FeaturedRow({ project, delay }) {
  return (
    <Reveal as="article" delay={delay} className="work-row border-b border-line">
      <div className="grid grid-cols-1 gap-5 py-8 pl-5 sm:grid-cols-12 sm:gap-6">
        <div className="flex items-baseline justify-between sm:col-span-3 sm:block">
          <span className="mono text-[0.72rem] text-ink-faint">
            {primaryIndex.get(project.slug)}
          </span>
          <span className="mono mt-2 block text-[0.72rem] text-ink-faint">
            {project.period}
          </span>
        </div>

        <div className="sm:col-span-6">
          <h3 className="work-title display text-[clamp(1.3rem,2.6vw,1.7rem)] text-ink transition-colors">
            {project.title}
          </h3>
          <p className="mono mt-1 text-[0.78rem] text-ink-soft">{project.role}</p>
          <p className="mt-3 max-w-xl text-[0.95rem] leading-relaxed text-ink-soft">
            {project.summary}
          </p>
          {project.metric && (
            <p className="mt-3 flex max-w-xl gap-2 text-sm text-ink">
              <span aria-hidden="true" className="mono text-accent">
                +
              </span>
              {project.metric}
            </p>
          )}
          <div className="mt-4 flex flex-wrap gap-2">
            {project.stack.map((s) => (
              <span key={s} className="tag">
                {s}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-row flex-wrap gap-x-5 gap-y-2 pr-5 sm:col-span-3 sm:flex-col sm:items-end sm:text-right">
          {project.caseStudy && (
            <CaseStudyLink project={project} label="Case study" />
          )}
          {project.links.map((l) => (
            <ExternalLink key={l.href} href={l.href} label={l.label} />
          ))}
        </div>
      </div>
    </Reveal>
  );
}

function AdditionalRow({ project, delay }) {
  return (
    <Reveal
      as="article"
      delay={delay}
      className="work-row flex flex-col gap-3 border-b border-line py-6 pl-5 sm:flex-row sm:items-baseline sm:gap-6"
    >
      <span className="mono text-[0.72rem] text-ink-faint sm:w-28 sm:shrink-0">
        {project.period}
      </span>
      <div className="sm:flex-1">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <h3 className="work-title display text-[1.15rem] text-ink transition-colors">
            {project.title}
          </h3>
          {project.note && (
            <span className="mono rounded-[3px] border border-line px-2 py-0.5 text-[0.62rem] uppercase tracking-wider text-ink-faint">
              {project.note}
            </span>
          )}
        </div>
        <p className="mt-2 max-w-xl text-[0.9rem] leading-relaxed text-ink-soft">
          {project.summary}
        </p>
      </div>
      <div className="flex flex-row flex-wrap gap-x-5 gap-y-2 pr-5 sm:flex-col sm:items-end sm:text-right">
        {project.links.map((l) => (
          <ExternalLink key={l.href} href={l.href} label={l.label} />
        ))}
      </div>
    </Reveal>
  );
}

export default function Home() {
  return (
    <div id="top" className="min-h-screen bg-paper text-ink">
      <SiteNav />

      <main id="main" tabIndex={-1} className="outline-none">
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-line pt-28 pb-16 sm:pt-32 sm:pb-24">
          <div
            className="pointer-events-none absolute inset-0 grid-paper opacity-70"
            aria-hidden="true"
          />
          <div className="relative mx-auto grid max-w-6xl grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <Reveal as="p" className="eyebrow">
                {site.tagline}
              </Reveal>

              <Reveal as="h1" delay={60} className="display mt-6 text-ink">
                <span className="block text-[clamp(2.75rem,9vw,6rem)]">
                  Anthony Zaino
                </span>
                <span className="mt-3 block text-[clamp(1.4rem,4vw,2.4rem)] font-medium tracking-[-0.02em] text-ink-soft">
                  Websites that load fast, rank well,
                  <br className="hidden sm:block" /> and move the numbers that
                  matter.
                </span>
              </Reveal>

              <Reveal
                as="p"
                delay={120}
                className="mt-8 max-w-xl text-lg leading-relaxed text-ink-soft"
              >
                Business-focused web developer with 6+ years building production
                experiences across front-end development, WordPress and HubSpot
                CMS, technical SEO, and API-driven applications. Most recently, I
                spent three years owning day-to-day development for multi-market
                corporate websites serving the U.S. and Canada.
              </Reveal>

              <Reveal
                delay={180}
                className="mt-10 flex flex-wrap items-center gap-3"
              >
                <a
                  href="#work"
                  className="mono rounded-[3px] bg-ink px-5 py-3 text-[0.82rem] text-paper transition-colors hover:bg-accent"
                >
                  See selected work
                </a>
                <a
                  href="/Anthony_Zaino_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mono rounded-[3px] border border-line-strong px-5 py-3 text-[0.82rem] text-ink transition-colors hover:border-ink"
                >
                  Download résumé
                  <span className="sr-only"> (PDF, opens in a new tab)</span>
                </a>
              </Reveal>
            </div>

            {/* Results ledger — the signature */}
            <Reveal delay={120} className="lg:col-span-5">
              <div className="border border-line bg-surface">
                <div className="flex items-center justify-between border-b border-line px-5 py-3">
                  <span className="eyebrow">Selected results</span>
                  <span className="mono text-[0.7rem] text-ink-faint">
                    / measured
                  </span>
                </div>
                <dl>
                  {results.map((r, i) => (
                    <div
                      key={r.label}
                      className={`flex items-baseline gap-5 px-5 py-5 ${
                        i !== results.length - 1 ? "border-b border-line" : ""
                      }`}
                    >
                      <dt className="display w-24 shrink-0 text-[1.9rem] text-ink">
                        {r.value}
                      </dt>
                      <dd className="text-sm leading-snug text-ink-soft">
                        {r.label}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>
          </div>
        </section>

        {/* About */}
        <section id="about" className="border-b border-line py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <Reveal>
              <SectionLabel code="01">About</SectionLabel>
            </Reveal>

            <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
              <Reveal as="div" className="lg:col-span-7">
                <h2 className="display max-w-2xl text-[clamp(1.6rem,3.5vw,2.5rem)] text-ink">
                  I turn business requests into clean, maintainable websites.
                </h2>
                <div className="mt-8 max-w-2xl space-y-5 text-lg leading-relaxed text-ink-soft">
                  <p>
                    At S&amp;P USA Ventilation Systems I ran the marketing
                    team&rsquo;s web work across the U.S. and Canadian sites —
                    building landing pages and reusable components, keeping the
                    brand and messaging consistent, and writing the product and
                    campaign copy that turned engineering-heavy specs into
                    something customers could actually follow. Redirects,
                    structured data, analytics, accessibility, and EN/FR-CA
                    content came with the territory.
                  </p>
                  <p>
                    Outside of client work I build and run my own products —
                    Odds on Deck, a full-stack sports-odds research platform, and
                    Kids Color Station, a content site built to grow through
                    search. I&rsquo;m equally at home in custom code and a CMS,
                    and I optimize for what a business actually feels: faster
                    pages, cleaner workflows, and changes that go live without
                    drama.
                  </p>
                  <p>
                    I&rsquo;m looking for a long-term role where front-end, CMS,
                    content, SEO, and product thinking all matter.
                  </p>
                </div>
              </Reveal>

              <Reveal as="div" delay={80} className="lg:col-span-5">
                <div className="border-t border-line">
                  {[
                    ["Based", "Jacksonville, FL — remote-friendly"],
                    ["Focus", "Front-end · CMS · SEO · content & brand"],
                    ["Background", "Full Sail University · web development & content"],
                    [
                      "Off the clock",
                      "Father of four, roller hockey player, martial arts, history",
                    ],
                  ].map(([k, v]) => (
                    <div
                      key={k}
                      className="grid grid-cols-3 gap-4 border-b border-line py-4"
                    >
                      <dt className="mono text-[0.72rem] uppercase tracking-wider text-ink-faint">
                        {k}
                      </dt>
                      <dd className="col-span-2 text-sm text-ink">{v}</dd>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Work */}
        <section id="work" className="border-b border-line py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <Reveal>
              <SectionLabel code="02">Selected work</SectionLabel>
              <h2 className="display mt-6 max-w-2xl text-[clamp(1.6rem,3.5vw,2.5rem)] text-ink">
                Things I&rsquo;ve built and kept running.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-soft">
                Two flagships lead: a full-stack product of my own and three
                years of corporate marketing-site ownership. Each card opens a
                short case study.
              </p>
            </Reveal>

            {/* Flagship projects */}
            <div className="mt-12 space-y-px">
              {flagshipProjects.map((p) => (
                <FlagshipCard key={p.slug} project={p} />
              ))}
            </div>

            {/* Featured projects */}
            <div className="mt-16 border-t border-line">
              {featuredProjects.map((p, i) => (
                <FeaturedRow key={p.slug} project={p} delay={(i % 3) * 60} />
              ))}
            </div>

            {/* Additional work */}
            <div className="mt-16">
              <Reveal>
                <SectionLabel code="02b">Additional work</SectionLabel>
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink-soft">
                  Longer-term maintenance, community work, and framework-free
                  experiments.
                </p>
              </Reveal>
              <div className="mt-8 border-t border-line">
                {additionalProjects.map((p, i) => (
                  <AdditionalRow key={p.slug} project={p} delay={(i % 3) * 60} />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Capabilities */}
        <section id="capabilities" className="border-b border-line py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <Reveal>
              <SectionLabel code="03">Capabilities</SectionLabel>
              <h2 className="display mt-6 max-w-2xl text-[clamp(1.6rem,3.5vw,2.5rem)] text-ink">
                A practical stack, not a buzzword list.
              </h2>
            </Reveal>

            <div className="mt-12 border-t border-line">
              {capabilities.map((group, i) => (
                <Reveal
                  key={group.heading}
                  delay={(i % 2) * 60}
                  className="grid grid-cols-1 gap-4 border-b border-line py-7 sm:grid-cols-12"
                >
                  <h3 className="mono text-[0.8rem] uppercase tracking-wider text-ink sm:col-span-4">
                    {group.heading}
                  </h3>
                  <div className="flex flex-wrap gap-2 sm:col-span-8">
                    {group.items.map((item) => (
                      <span key={item} className="tag">
                        {item}
                      </span>
                    ))}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Log / learning */}
        <section id="log" className="border-b border-line py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <Reveal>
              <SectionLabel code="04">Recent log</SectionLabel>
              <h2 className="display mt-6 max-w-2xl text-[clamp(1.6rem,3.5vw,2.5rem)] text-ink">
                Lately I&rsquo;ve gone deep on AI-assisted development.
              </h2>
            </Reveal>

            <Reveal as="p" delay={40} className="mt-6 max-w-xl text-base leading-relaxed text-ink-soft">
              Anthropic Academy developer coursework — the Claude API, Claude
              Code, Model Context Protocol, and Agent Skills. Each completion is
              verifiable below.
            </Reveal>

            <div className="mt-10 border-t border-line">
              {coursework.map((entry, i) => (
                <Reveal
                  key={entry.title}
                  delay={(i % 2) * 60}
                  className="flex flex-col gap-2 border-b border-line py-5 sm:flex-row sm:items-baseline sm:gap-8"
                >
                  <span className="mono text-[0.78rem] text-accent sm:w-24 sm:shrink-0">
                    {entry.code}
                  </span>
                  <span className="text-base text-ink sm:flex-1">
                    {entry.title}
                  </span>
                  <span className="mono text-[0.78rem] text-ink-faint">
                    Anthropic
                  </span>
                  <ExternalLink href={entry.verify} label="Verify" />
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Contact — the deliberate dark moment */}
        <section id="contact" className="bg-ink py-20 text-paper sm:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <Reveal>
              <div className="flex items-baseline gap-3">
                <span className="mono text-[0.72rem] tracking-[0.2em] text-accent-soft">
                  05
                </span>
                <span className="mono text-[0.72rem] uppercase tracking-[0.22em] text-paper/60">
                  Contact
                </span>
              </div>
              <h2 className="display mt-6 max-w-3xl text-[clamp(2rem,5vw,3.5rem)] text-paper">
                Let&rsquo;s build something that lasts.
              </h2>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-paper/70">
                Open to marketing web developer, web experience, front-end/CMS,
                WordPress, and full-stack roles — in Jacksonville or remote. I
                usually reply within a day.
              </p>
            </Reveal>

            <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12">
              <Reveal className="lg:col-span-7">
                <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                  <div>
                    <h3 className="mono text-[0.78rem] uppercase tracking-wider text-paper/50">
                      What I help with
                    </h3>
                    <ul className="mt-4 space-y-2 text-paper/80">
                      <li>Business sites, landing pages, and CMS updates</li>
                      <li>WordPress and HubSpot CMS development</li>
                      <li>Front-end with React and Next.js</li>
                      <li>Technical SEO, Core Web Vitals, analytics</li>
                      <li>Custom tools and full-stack apps</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="mono text-[0.78rem] uppercase tracking-wider text-paper/50">
                      For hiring teams
                    </h3>
                    <ul className="mt-4 space-y-2 text-paper/80">
                      <li>6+ years building production websites</li>
                      <li>At home with non-technical stakeholders</li>
                      <li>Front-end, CMS, and SEO in one person</li>
                      <li>Remote or on-site near Jacksonville</li>
                    </ul>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={80} className="lg:col-span-5">
                <div className="border border-paper/15">
                  {[
                    {
                      label: "Email",
                      value: "zainodev88@gmail.com",
                      href: "mailto:zainodev88@gmail.com",
                      external: false,
                    },
                    {
                      label: "LinkedIn",
                      value: "anthony-zaino",
                      href: "https://www.linkedin.com/in/anthony-zaino-89411174",
                      external: true,
                    },
                    {
                      label: "GitHub",
                      value: "anthonyzaino88",
                      href: "https://github.com/anthonyzaino88",
                      external: true,
                    },
                    {
                      label: "Résumé",
                      value: "Download PDF",
                      href: "/Anthony_Zaino_Resume.pdf",
                      external: true,
                    },
                  ].map((row, i, arr) => (
                    <a
                      key={row.label}
                      href={row.href}
                      target={row.external ? "_blank" : undefined}
                      rel={row.external ? "noopener noreferrer" : undefined}
                      className={`group flex items-center justify-between px-5 py-4 transition-colors hover:bg-paper/5 ${
                        i !== arr.length - 1 ? "border-b border-paper/15" : ""
                      }`}
                    >
                      <span className="mono text-[0.72rem] uppercase tracking-wider text-paper/50">
                        {row.label}
                      </span>
                      <span className="flex items-center gap-2 text-paper">
                        {row.value}
                        {row.external && (
                          <span className="sr-only"> (opens in a new tab)</span>
                        )}
                        <span
                          aria-hidden="true"
                          className="text-accent-soft transition-transform group-hover:translate-x-0.5"
                        >
                          →
                        </span>
                      </span>
                    </a>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
