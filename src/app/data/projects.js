// Single source of truth for every project shown on the site.
//
// Homepage cards, the Work hierarchy, the case-study pages at /work/[slug], and
// the sitemap all read from this file, so dates, technologies, descriptions,
// metrics, and links can never drift between components. Edit facts here only.

/**
 * @typedef {Object} ProjectLink
 * @property {string} label      Human-readable label (e.g. "Live platform").
 * @property {string} href       Absolute URL.
 * @property {boolean} [external] True if it should open in a new tab.
 */

/**
 * @typedef {Object} CaseStudy
 * @property {string} overview          Plain-language summary of the project.
 * @property {string} problem           The business problem it addresses.
 * @property {string} roleOwnership     What I personally owned / did not own.
 * @property {string[]} [constraints]   Real constraints that shaped the build.
 * @property {string} approach          The technical approach taken.
 * @property {string[]} decisions       Important engineering / UX decisions.
 * @property {string} outcome           Outcome narrative.
 * @property {string[]} [results]       Measurable, supportable results.
 * @property {string} [disclosure]      Optional note shown above the screenshots
 *   (e.g. documenting tenure and that a live site has since changed).
 */

/**
 * @typedef {Object} ProjectImage
 * @property {string} src                 Path under /public.
 * @property {string} alt                 Descriptive alt text.
 * @property {string} caption             Visible figure caption.
 * @property {"wide"|"mobile"} [orientation] Layout hint; "mobile" renders in a
 *   compact grid. Defaults to wide.
 */

/**
 * @typedef {Object} Project
 * @property {string} slug            URL slug under /work/[slug].
 * @property {string} title           Project name.
 * @property {string} tagline         One-line descriptor.
 * @property {string} role            My role.
 * @property {string} period          Verified date range or descriptor.
 * @property {"flagship"|"featured"|"additional"} group  Hierarchy tier.
 * @property {string} [flagshipKind]  "Product" | "Client work" (flagship only).
 * @property {string} [note]          Extra label, e.g. "Concept / demo".
 * @property {string} summary         Card blurb.
 * @property {string[]} [highlights]  Bullet points shown on prominent cards.
 * @property {string} [metric]        Headline result for compact cards.
 * @property {string[]} stack         Technologies actually used.
 * @property {ProjectLink[]} links    External live / source links.
 * @property {ProjectImage[]} [images] Optional screenshots for the case study.
 * @property {CaseStudy} [caseStudy]  Present => a /work/[slug] page is generated.
 */

/** @type {Project[]} */
export const projects = [
  {
    slug: "odds-on-deck",
    title: "Odds on Deck",
    tagline: "Sports-odds research platform",
    role: "Founder & Full-Stack Developer",
    period: "2024 — Present",
    group: "flagship",
    flagshipKind: "Product",
    summary:
      "A sports-odds research platform that compares lines from 10+ sportsbooks across MLB, NFL, and NHL, removes the vig, and automatically grades tracked props against official results.",
    highlights: [
      "Live odds from 10+ sportsbooks, normalized across MLB, NFL & NHL",
      "Vig-free market probabilities with automated result validation",
      "~90% lower third-party API costs via batched requests + game-time-aware caching",
    ],
    metric: "~90% lower API costs",
    stack: [
      "Next.js",
      "React",
      "JavaScript",
      "Supabase / PostgreSQL",
      "Prisma",
      "Tailwind",
      "REST APIs",
      "Cron jobs",
    ],
    images: [
      {
        src: "/screenshots/odds-on-deck/ood-homepage.jpeg",
        alt: "Odds on Deck homepage on a dark UI showing today's game-slate counts by league, a top-props list with prices and win probabilities, and a transparent record with tracked count and hit rate.",
        caption: "Homepage — today's slate, top props, and the transparent tracked record.",
        orientation: "wide",
      },
      {
        src: "/screenshots/odds-on-deck/ood-game-slate.jpeg",
        alt: "Odds on Deck Today's Slate page listing a full MLB schedule with live and final game states and scores.",
        caption: "Today's Slate — full schedule with live and final game states.",
        orientation: "wide",
      },
      {
        src: "/screenshots/odds-on-deck/ood-editor-picks.jpeg",
        alt: "Odds on Deck Editor's Picks page with pick-strategy filters (Safe, Balanced, Value, All), a curated shortlist of props with quality scores and win probabilities, and moneyline comparisons.",
        caption: "Editor's Picks — a curated shortlist with quality score and win-probability filters.",
        orientation: "wide",
      },
      {
        src: "/screenshots/odds-on-deck/ood-parlay-gen.jpeg",
        alt: "Odds on Deck parlay comparison view showing a long list of games with combined lines and implied probabilities compared across sportsbooks.",
        caption: "Parlay comparison — combined lines and implied probability across books.",
        orientation: "wide",
      },
    ],
    links: [
      { label: "Live platform", href: "https://oddsondeck.com", external: true },
      {
        label: "Source",
        href: "https://github.com/anthonyzaino88/odds-on-deck",
        external: true,
      },
    ],
    caseStudy: {
      overview:
        "Odds on Deck compares betting lines from more than ten sportsbooks across MLB, NFL, and NHL, converts them into vig-free market probabilities, and tracks how flagged props resolve against official results — so research is based on measured outcomes rather than marketing claims.",
      problem:
        "Odds move constantly and differ between books, and most tools either lock data behind expensive APIs or never verify whether a pick actually won. I wanted a fast, honest research surface that stays cheap to run and holds itself accountable to real results.",
      roleOwnership:
        "Sole founder and developer. I own the data model, ingestion, caching strategy, API budget, front-end, and deployment.",
      constraints: [
        "High-volume odds data under strict third-party API cost limits",
        "Games and lines change in real time, so data freshness matters",
        "Single-maintainer project — everything has to stay simple enough to run alone",
      ],
      approach:
        "A unified data model normalizes MLB, NFL, and NHL odds into one shape. A game-time-aware cache batches requests and only refetches when lines are likely to have moved, and scheduled jobs pull official results to grade tracked props automatically.",
      decisions: [
        "Batched fetches plus a game-time-aware prop cache cut third-party API costs by roughly 90%",
        "One normalized schema across three leagues instead of per-league special cases",
        "Automated result validation against official box scores so tracked props grade themselves",
        "Vig removed from book lines to show a fair-market probability, not a marketing number",
        "Kept the stack JavaScript-first (Next.js / React) for fast solo iteration",
      ],
      outcome:
        "A live platform that surfaces scored props each day with a transparent, verifiable track record, running at a fraction of the naive API cost.",
      results: [
        "Approximately 90% reduction in third-party API usage costs through batched requests and game-time-aware caching",
        "Unified MLB / NFL / NHL coverage from 10+ sportsbooks",
        "Automated, auditable result validation",
      ],
    },
  },
  {
    slug: "sp-usa-canada",
    title: "S&P USA & Soler & Palau Canada",
    shortName: "S&P",
    tagline: "Corporate marketing websites — US & Canada",
    role: "Primary Web Developer, Marketing",
    period: "2022 — 2025",
    group: "flagship",
    flagshipKind: "Client work",
    summary:
      "As the primary in-house web developer in the marketing department, I maintained and extended the U.S. and Canadian corporate websites—combining front-end development, web design, digital brand implementation, web copy, technical SEO, analytics, accessibility, and EN/FR-CA content.",
    highlights: [
      "Page redesigns, reusable components, and product & application pages",
      "Technical SEO, Core Web Vitals, structured data, redirects & analytics",
      "Accessibility, rep-locator tooling, and U.S./Canadian EN/FR-CA support",
    ],
    metric: "80%+ organic search visibility",
    stack: [
      "HTML",
      "CSS",
      "JavaScript",
      "Web Components",
      "Technical SEO",
      "Structured data",
      "GA4",
      "IIS / web.config",
    ],
    images: [
      {
        src: "/screenshots/soler-palau/sp-usa-homepage.png",
        alt: "S&P USA Ventilation Systems homepage with a hero banner, a featured TD-MIXVENT product, industry-segment tiles, the Quickship program section, and footer links.",
        caption: "S&P USA homepage — hero, featured product, and industry-segment navigation.",
        orientation: "wide",
        featured: true,
      },
      {
        src: "/screenshots/soler-palau/solerpalau-pc-homepage.jpeg",
        alt: "Premium Choice ventilation fans landing page showing featured fan-series cards, certification logos, and a Premium Choice Difference section.",
        caption: "Premium Choice product-line landing page — featured series and certifications.",
        orientation: "wide",
        featured: true,
      },
      {
        src: "/screenshots/soler-palau/pc-product-page.jpeg",
        alt: "Premium Choice PCV ceiling-mount fan product page with a hero, in-page sub-navigation, and expandable accordion sections for features, certifications, applications, and dimensions.",
        caption: "Product page built from reusable accordion components (features, certifications, applications, dimensions).",
        orientation: "wide",
        featured: true,
      },
      {
        src: "/screenshots/soler-palau/pc-product-page-two.jpeg",
        alt: "Premium Choice PCD ceiling-mount fan product page showing multiple model cards with specs and reusable product-detail sections.",
        caption: "PCD product page — reusable model cards and product-detail sections.",
        orientation: "wide",
      },
      {
        src: "/screenshots/soler-palau/acc-page.jpeg",
        alt: "Premium Choice accessories and modules page with an expandable, model-based selector listing product codes to find compatible accessories.",
        caption: "Accessories & modules page with a model-based accessory selector.",
        orientation: "wide",
      },
      {
        src: "/screenshots/soler-palau/outside-air.jpeg",
        alt: "S&P USA Indoor Air Quality landing page with long-form educational content, a health-and-wellness section, and a grid of ventilation product solutions.",
        caption: "Indoor Air Quality application page — long-form content and a solutions grid.",
        orientation: "wide",
        featured: true,
      },
      {
        src: "/screenshots/soler-palau/mixed-use-landingpage.jpeg",
        alt: "S&P USA mixed-use building application guide with building-type cards and a detailed fan-application reference table.",
        caption: "U.S. mixed-use building application guide with a fan-application reference table.",
        orientation: "wide",
      },
      {
        src: "/screenshots/soler-palau/canada-landingpage.jpeg",
        alt: "S&P Canada mixed-use building application guide — the Canadian-market equivalent of the U.S. page with market-specific products and content.",
        caption: "Canadian-market equivalent — the same application guide adapted for S&P Canada.",
        orientation: "wide",
      },
      {
        src: "/screenshots/soler-palau/s-p-canada.jpeg",
        alt: "S&P Canada homepage with a hero, SDB Series highlight, a services grid, a 20-years-in-Canada section, and an English/French language toggle.",
        caption: "S&P Canada homepage supporting the Canadian market and EN/FR-CA content.",
        orientation: "wide",
        featured: true,
      },
      {
        src: "/screenshots/soler-palau/pwa-sp-two.png",
        alt: "S&P field app home screen (progressive web app) with tiles for Products, Library, Cross Reference, and Optisizer and a bottom navigation bar.",
        caption: "Field app (PWA) — home hub.",
        orientation: "mobile",
      },
      {
        src: "/screenshots/soler-palau/pwa-sp.png",
        alt: "S&P field app products screen showing a grid of ventilation product categories with product images and labels.",
        caption: "Field app (PWA) — product catalog.",
        orientation: "mobile",
      },
      {
        src: "/screenshots/soler-palau/pwa-sp-three.png",
        alt: "S&P field app category drill-down for Centrifugal Filtered Supply Fans, listing the KSFV and CSF series with a back-to-categories link.",
        caption: "Field app (PWA) — series drill-down.",
        orientation: "mobile",
      },
      {
        src: "/screenshots/soler-palau/pwa-sp-four.png",
        alt: "S&P field app model list for the KSFV series showing individual models with prices and Order Now buttons.",
        caption: "Field app (PWA) — model list with pricing and ordering.",
        orientation: "mobile",
      },
      {
        src: "/screenshots/soler-palau/reps-mobile.jpeg",
        alt: "S&P rep-locator directory listing sales-representative cards, each with a company logo, coverage states, and a regional badge such as Midwest, West, or East.",
        caption: "Rep locator — representative directory by region and coverage.",
        orientation: "mobile",
        featured: true,
      },
      {
        src: "/screenshots/soler-palau/reps-mobile-two.jpeg",
        alt: "S&P rep-locator detail overlay for A to Z Sales and Marketing showing territory, phone, email, website, and the assigned S&P USA regional manager.",
        caption: "Rep locator — representative detail with contact info and regional manager.",
        orientation: "mobile",
      },
    ],
    // Live-site links intentionally omitted: both corporate sites have changed
    // since my 2022–2025 tenure and no longer represent this work.
    links: [],
    caseStudy: {
      disclosure:
        "The screenshots and examples below document selected work completed during my tenure as S&P USA’s primary web developer from 2022–2025. The company’s websites have continued to change since my departure.",
      overview:
        "For three years I was the primary in-house web developer in the marketing department, responsible for the day-to-day build and upkeep of the U.S. and Canadian corporate websites for an international ventilation manufacturer.",
      problem:
        "Two market sites needed steady front-end work, stronger technical SEO, and reliable content operations, with requests arriving from marketing, sales, product, and engineering — often informally and on short timelines.",
      roleOwnership:
        "I owned front-end implementation, site maintenance, digital brand consistency, and web content across both markets. In addition to development, I wrote and refined product, application, landing-page, and campaign copy—turning technical information and stakeholder requests into clear, customer-facing content. I did not design or rebuild every part of the corporate platform; the screens shown here represent pages, components, content, and tooling I built or led.",
      constraints: [
        "Enterprise environment on IIS with web.config-driven routing and redirects",
        "Bilingual EN / FR-CA content requirements across two market sites",
        "Non-technical stakeholders across marketing, sales, product, and engineering",
      ],
      approach:
        "I combined front-end development, web design, technical SEO, and content strategy to improve the complete website experience. This included building reusable components, establishing consistent visual and content patterns, refining messaging and calls to action, translating engineering-heavy product information for customers, managing redirects and structured data, supporting analytics and accessibility, and coordinating U.S. and Canadian EN/FR-CA content.",
      decisions: [
        "Established consistent layouts, messaging patterns, and calls to action across product and application pages",
        "Translated technical product information into accessible, search-focused customer copy",
        "Maintained digital brand consistency across the U.S., Canadian, and Premium Choice web experiences",
        "Balanced SEO requirements with product accuracy and the established brand voice",
        "Used reusable components and templates to keep pages consistent and easier to maintain",
        "Treated accessibility, semantics, analytics, and technical SEO as part of “done”",
      ],
      outcome:
        "Steady, dependable web operations across two markets — an 80%+ increase in measured organic search visibility during the period, plus consistent branded experiences and a component-and-content workflow non-technical teams could rely on.",
      results: [
        "80%+ increase in measured organic search visibility during the period",
        "Two corporate markets supported (US & Canada)",
        "Bilingual EN / FR-CA content supported",
      ],
    },
  },
  {
    slug: "renewaire",
    title: "RenewAire WordPress Redesign",
    tagline: "WordPress redesign support",
    role: "WordPress & Front-End Support",
    period: "Sister company",
    group: "featured",
    summary:
      "Supported a full WordPress redesign for a sister company — Elementor build-out, WPForms, Yoast SEO, content migration, and translation workflows, working closely with marketing stakeholders.",
    highlights: [
      "WordPress + Elementor build with WPForms and Yoast SEO",
      "Content migration and translation workflows",
      "Balanced design, content, SEO & usability with marketing",
    ],
    metric: "Full WordPress redesign support",
    stack: [
      "WordPress",
      "Elementor",
      "WPForms",
      "Yoast SEO",
      "Content migration",
      "Translation",
    ],
    images: [
      {
        src: "/screenshots/renewaire/renewaire-homepage.jpeg",
        alt: "RenewAire WordPress homepage with a hero, an About RenewAire section, Commercial and Residential ERV sections, featured products, an ERV benefits section, and a How To Buy area.",
        caption: "RenewAire WordPress homepage — hero, ERV sections, featured products, and benefits.",
        orientation: "wide",
      },
      {
        src: "/screenshots/renewaire/renewaire-three.jpeg",
        alt: "RenewAire Energy Recovery Ventilators and Dedicated Outdoor Air Systems landing page with Commercial ERVs, Residential ERVs, and Parts & Accessories sections plus certification, maintenance, and reliability highlights.",
        caption: "ERV / DOAS product landing page — commercial, residential, and parts sections.",
        orientation: "wide",
      },
      {
        src: "/screenshots/renewaire/renewaire-two.jpeg",
        alt: "RenewAire Indoor Air Quality article page with long-form content, ventilation-strategy house diagrams for exhaust-only, balanced, and energy-recovery ventilation, an explainer video, and an FAQ accordion.",
        caption: "Indoor Air Quality article — ventilation-strategy diagrams, video, and FAQ.",
        orientation: "wide",
      },
      {
        src: "/screenshots/renewaire/renewaire-four.jpeg",
        alt: "RenewAire Maintenance and Cleaning support page with a maintenance video, a Find Your Manual tool, and commercial and residential ERV maintenance sections.",
        caption: "Maintenance & cleaning support page — manual finder and maintenance guides.",
        orientation: "wide",
      },
      {
        src: "/screenshots/renewaire/renewaire-five.jpeg",
        alt: "RenewAire Case Studies listing page with a featured stadium case study and a paginated grid of application case studies across schools, municipal, healthcare, and other markets.",
        caption: "Case Studies library — featured case study and a paginated application grid.",
        orientation: "wide",
      },
    ],
    links: [
      { label: "Visit site", href: "https://www.renewaire.com/", external: true },
    ],
    caseStudy: {
      overview:
        "Supported a full WordPress redesign for RenewAire, a sister company, focused on the marketing site build, content, and SEO.",
      problem:
        "The redesign needed hands-on WordPress and front-end support to balance design intent, content structure, SEO, and multilingual needs.",
      roleOwnership:
        "WordPress and front-end support alongside the marketing team. I contributed build, content, and SEO work rather than owning the entire redesign.",
      approach:
        "Worked in Elementor with WPForms and Yoast, migrated and structured content, set up translation workflows, and tuned on-page SEO and usability.",
      decisions: [
        "Elementor plus reusable patterns to keep the marketing team self-sufficient",
        "Yoast-driven on-page SEO and clean content structure",
        "Translation workflow to support multilingual content",
      ],
      outcome:
        "A redesigned WordPress marketing site with a maintainable content and SEO foundation.",
    },
  },
  {
    slug: "kids-color-station",
    title: "Kids Color Station",
    tagline: "SEO-driven educational content site",
    role: "Founder & Developer",
    period: "2024 — Present",
    group: "featured",
    summary:
      "A Next.js educational content site for printable coloring pages and worksheets — Firebase-backed publishing, search and category architecture, AI-assisted page generation, authentication, and a full SEO/analytics/ads setup.",
    highlights: [
      "Firebase-backed publishing with search + category architecture",
      "AI-assisted coloring-page generation and user authentication",
      "SEO, GA4/GTM, and AdSense wired in for organic growth",
    ],
    metric: "Built for organic growth",
    stack: [
      "Next.js",
      "Firebase",
      "Authentication",
      "SEO",
      "GA4 / GTM",
      "AdSense",
    ],
    links: [
      {
        label: "Live site",
        href: "https://www.kidscolorstation.com/",
        external: true,
      },
    ],
    caseStudy: {
      overview:
        "Kids Color Station is a Next.js content site that publishes printable coloring pages and worksheets, built to grow through organic search.",
      problem:
        "Printable-content sites live or die on content volume and discoverability, so I needed a fast publishing workflow, a clear category and search structure, and SEO built in from the start.",
      roleOwnership:
        "Founder and sole developer — product, content architecture, SEO, analytics, monetization, and deployment.",
      constraints: [
        "Content has to scale without the site becoming slow or messy",
        "Solo project, so publishing must stay low-effort",
        "Monetization (AdSense) can't wreck Core Web Vitals or UX",
      ],
      approach:
        "A Firebase-backed publishing and content workflow feeds a category and search architecture, AI assists coloring-page generation, authentication gates certain features, and GA4/GTM plus AdSense are integrated alongside on-page SEO.",
      decisions: [
        "Category and search architecture designed for organic discovery",
        "Firebase for a low-friction publishing and content pipeline",
        "AI-assisted generation to scale coloring-page output",
        "Analytics (GA4/GTM) and AdSense integrated without sacrificing performance",
      ],
      outcome:
        "A growing, self-serve content site with a repeatable publishing workflow and an SEO, analytics, and monetization foundation.",
    },
  },
  {
    slug: "instagram-autoposter-engine",
    title: "Instagram Autoposter Engine",
    tagline: "Content-automation platform with human review",
    role: "Full-Stack Developer",
    period: "2026",
    group: "featured",
    summary:
      "A full-stack content-automation platform: a FastAPI backend and Next.js/TypeScript frontend that generate, schedule, and publish Instagram posts through human review gates, using OpenAI, Wikimedia media, and the Instagram Graph API.",
    highlights: [
      "FastAPI backend with SQLModel/SQLite; Next.js/TypeScript frontend",
      "OpenAI + Wikimedia media generation with human review gates",
      "Scheduled generation and publishing via the Instagram Graph API",
    ],
    metric: "Idea → review → publish pipeline",
    stack: [
      "FastAPI",
      "Next.js",
      "TypeScript",
      "SQLModel / SQLite",
      "OpenAI API",
      "Instagram Graph API",
    ],
    links: [
      {
        label: "Source",
        href: "https://github.com/anthonyzaino88/instagram-autoposter-engine",
        external: true,
      },
    ],
    caseStudy: {
      overview:
        "A content-automation platform that drafts, schedules, and publishes Instagram posts, keeping a human in the loop before anything goes live.",
      problem:
        "Consistent social publishing is repetitive and time-consuming, but fully automated posting is risky. The goal was to automate the busywork while keeping human judgment on final approval.",
      roleOwnership:
        "Full-stack developer — backend API, frontend, data model, and third-party integrations.",
      approach:
        "A FastAPI backend with SQLModel/SQLite handles generation, scheduling, and state. A Next.js/TypeScript frontend provides review and control. OpenAI drafts content, Wikimedia supplies media, and the Instagram Graph API publishes — with explicit human review gates before anything is posted.",
      decisions: [
        "Human review gates before publishing, so automation never posts unattended",
        "FastAPI + SQLModel for a typed, lightweight backend",
        "Scheduled generation and publishing decoupled from review",
      ],
      outcome:
        "A working idea-to-publish pipeline with human approval built into the flow.",
    },
  },
  {
    slug: "techvault",
    title: "TechVault",
    tagline: "Framework-free progressive web app",
    role: "Front-End Developer",
    period: "2025",
    group: "featured",
    summary:
      "A production-style PWA built with vanilla JavaScript and Web Components — offline support via service workers, Chart.js dashboards, client-side filtering/search, and a JSON-driven catalog.",
    highlights: [
      "Vanilla JS + Web Components, no framework dependencies",
      "Service-worker offline support and Chart.js dashboards",
      "JSON-driven catalog with filtering and search",
    ],
    metric: "Offline-first, zero frameworks",
    stack: [
      "Vanilla JS",
      "Web Components",
      "Service Workers",
      "Chart.js",
      "JSON",
    ],
    images: [
      {
        src: "/screenshots/techvault/techvalult-homepage.jpeg",
        alt: "TechVault home hub with tiles for Products, Documents, About, Analytics, Favorites, and Developer, plus an Install App button.",
        caption: "Home hub with install-as-app (PWA).",
        orientation: "mobile",
      },
      {
        src: "/screenshots/techvault/tv-one.jpeg",
        alt: "TechVault product catalog with category and price-range filters and a grid of product cards showing prices.",
        caption: "Product catalog with category and price filtering.",
        orientation: "mobile",
      },
      {
        src: "/screenshots/techvault/tv-five.jpeg",
        alt: "TechVault product catalog with an expanded product detail for the Pro X3 alongside the full product grid.",
        caption: "Product detail within the catalog.",
        orientation: "mobile",
      },
      {
        src: "/screenshots/techvault/tv-two.jpeg",
        alt: "TechVault document library with category and document-type filters and downloadable document cards such as quick-start guides, specifications, and manuals.",
        caption: "Document library with filtering and downloads.",
        orientation: "mobile",
      },
      {
        src: "/screenshots/techvault/tv-four.jpeg",
        alt: "TechVault favorites view listing saved products with remove actions.",
        caption: "Favorites — saved products, persisted client-side.",
        orientation: "mobile",
      },
      {
        src: "/screenshots/techvault/tv-three.jpeg",
        alt: "TechVault project overview page describing its PWA features, front-end technology stack, architecture, and project stats.",
        caption: "Project overview — features, stack, and stats.",
        orientation: "mobile",
      },
    ],
    links: [
      {
        label: "Live demo",
        href: "https://anthonyzaino88.github.io/TechVault/",
        external: true,
      },
      {
        label: "Source",
        href: "https://github.com/anthonyzaino88/TechVault",
        external: true,
      },
    ],
    caseStudy: {
      overview:
        "TechVault is a progressive web app built entirely with vanilla JavaScript and native Web Components — a deliberate exercise in how far modern web standards go without a framework.",
      problem:
        "Frameworks are convenient but add weight and abstraction. I wanted to prove out a fast, offline-capable, componentized app using only platform primitives.",
      roleOwnership:
        "Sole front-end developer — architecture, components, offline strategy, and data model.",
      constraints: [
        "No framework — only native Web Components and platform APIs",
        "Must work offline",
      ],
      approach:
        "Native Web Components structure the UI, a service worker provides offline support, Chart.js renders dashboards, and a JSON-driven catalog powers client-side filtering and search.",
      decisions: [
        "Native Web Components instead of a framework, for a lightweight footprint",
        "Service worker for offline-first behavior",
        "JSON-driven data so the catalog stays easy to edit",
      ],
      outcome:
        "A responsive, offline-capable PWA with dashboards and search, built on web standards alone.",
    },
  },
  {
    slug: "citrus-kings-hockey",
    title: "Citrus Kings Hockey",
    tagline: "Community hockey organization site",
    role: "Web Developer & Coach",
    period: "2017 — Present",
    group: "additional",
    summary:
      "Created the original organization site in 2017 and rebuilt it in React in 2022; continued supporting rosters, youth programs, tournaments, content, and analytics.",
    metric: "Maintained since 2017",
    stack: ["React", "JavaScript", "Analytics"],
    links: [
      {
        label: "Live site",
        href: "https://citruskingshockey.com/",
        external: true,
      },
      {
        label: "Source",
        href: "https://github.com/anthonyzaino88/ck2022",
        external: true,
      },
    ],
  },
  {
    slug: "european-logistic-services",
    title: "European Logistic Services",
    tagline: "Group-logistics concept",
    role: "Full-Stack Developer",
    period: "Concept / demo",
    group: "additional",
    note: "Concept / demo",
    summary:
      "A concept/demo logistics platform exploring geographic shipment grouping. Modeled the potential for 30–50% shipping savings through bulk coordination — a projection from the model, not a delivered result.",
    metric: "Modeled 30–50% potential savings (projected)",
    stack: ["Next.js", "Tailwind", "Sanity CMS", "Forms"],
    links: [
      {
        label: "Live demo",
        href: "https://swift-logistics-xi.vercel.app/",
        external: true,
      },
    ],
  },
  {
    slug: "web-components-blog",
    title: "Web Components Blog",
    tagline: "Framework-free blog on web standards",
    role: "Front-End Developer",
    period: "2022",
    group: "additional",
    summary:
      "A blog built entirely on native Web Components — a focused exercise in modern web standards and lightweight, framework-free front-end architecture.",
    metric: "Native Web Components, no framework",
    stack: ["Web Components", "HTML", "JavaScript", "CSS"],
    links: [
      { label: "Live blog", href: "https://roninmom.com/", external: true },
    ],
  },
];

export const flagshipProjects = projects.filter((p) => p.group === "flagship");
export const featuredProjects = projects.filter((p) => p.group === "featured");
export const additionalProjects = projects.filter(
  (p) => p.group === "additional"
);

/** Primary projects (flagship + featured) — the "no more than six" hiring set. */
export const primaryProjects = projects.filter(
  (p) => p.group === "flagship" || p.group === "featured"
);

/** Projects that have a full case-study page under /work/[slug]. */
export const caseStudies = projects.filter((p) => p.caseStudy);

/** @param {string} slug */
export function getProjectBySlug(slug) {
  return projects.find((p) => p.slug === slug);
}
