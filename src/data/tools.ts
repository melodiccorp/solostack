export type PricingTier = "Free Tier" | "Freemium" | "Paid";

export interface CategoryInfo {
  slug: string;
  name: string;
  description: string;
}

export interface SaasTool {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  category: string;
  categorySlug: string;
  pricingTier: PricingTier;
  startingPriceMonthly: number;
  typicalPaidMonthly: number;
  pricingNote: string;
  websiteUrl: string;
  featured: boolean;
  bestFor: string[];
  pros: string[];
  cons: string[];
  alternativesTo: string[];
}

export const CATEGORIES: CategoryInfo[] = [
  {
    slug: "email-newsletters",
    name: "Email & Newsletters",
    description:
      "Grow an audience, send automated sequences, and monetize newsletters without tech headaches.",
  },
  {
    slug: "websites-landing-pages",
    name: "Websites & Landing Pages",
    description:
      "Launch high-converting creator sites, portfolios, and sales pages in hours instead of weeks.",
  },
  {
    slug: "payments-digital-products",
    name: "Payments & Digital Products",
    description:
      "Accept global USD payments, handle international sales tax as Merchant of Record, and sell digital goods.",
  },
  {
    slug: "courses-communities",
    name: "Courses & Communities",
    description:
      "Host paid courses, memberships, and private creator communities with recurring billing.",
  },
  {
    slug: "automation-workflows",
    name: "Automation & Workflows",
    description:
      "Connect your SaaS stack together and eliminate repetitive manual work.",
  },
  {
    slug: "analytics-seo",
    name: "Analytics & SEO",
    description:
      "Lightweight, privacy-friendly web analytics to track traffic and conversions.",
  },
  {
    slug: "productivity-ops",
    name: "Productivity & Ops",
    description:
      "Docs, forms, scheduling, and AI voice tools to run a lean one-person business.",
  },
];

export const TOOLS: SaasTool[] = [
  {
    slug: "systeme-io",
    name: "Systeme.io",
    tagline: "All-in-one funnel, email, and course platform for lean solopreneurs.",
    description:
      "Systeme.io replaces 4–5 separate subscriptions by combining sales funnels, email marketing, online courses, and affiliate management into one affordable dashboard.",
    category: "Email & Newsletters",
    categorySlug: "email-newsletters",
    pricingTier: "Freemium",
    startingPriceMonthly: 0,
    typicalPaidMonthly: 27,
    pricingNote: "Free up to 2,000 contacts; Startup plan at $27/mo",
    websiteUrl: "https://systeme.io",
    featured: true,
    bestFor: ["Bootstrapped Solopreneurs", "Course Creators", "Digital Product Sellers"],
    pros: [
      "Generous free plan with up to 2,000 email subscribers",
      "Built-in funnels, email automation, and course hosting",
      "Zero transaction fees on paid plans",
    ],
    cons: [
      "Page builder design feels more functional than modern",
      "Fewer third-party integrations than dedicated tools",
    ],
    alternativesTo: ["ClickFunnels", "Kajabi", "Mailchimp", "Gumroad"],
  },
  {
    slug: "kit",
    name: "Kit (ConvertKit)",
    tagline: "Email-first operating system built specifically for professional creators.",
    description:
      "Kit is the go-to email marketing platform for writers, newsletter operators, and digital creators who want visual automations, creator network growth, and built-in paid newsletters.",
    category: "Email & Newsletters",
    categorySlug: "email-newsletters",
    pricingTier: "Freemium",
    startingPriceMonthly: 0,
    typicalPaidMonthly: 29,
    pricingNote: "Free up to 10,000 subscribers (basic); Creator plan from $29/mo",
    websiteUrl: "https://kit.com",
    featured: true,
    bestFor: ["Newsletter Writers", "Bloggers", "Digital Creators"],
    pros: [
      "Free newsletter plan up to 10,000 subscribers",
      "Clean visual automation builder and tagging system",
      "Creator Network helps cross-promote and grow faster",
    ],
    cons: [
      "Visual automations require a paid plan",
      "Limited landing page customization compared to Webflow",
    ],
    alternativesTo: ["Mailchimp", "Substack", "ActiveCampaign"],
  },
  {
    slug: "beehiiv",
    name: "beehiiv",
    tagline: "Modern newsletter platform with built-in ad network and referral engine.",
    description:
      "Built by early Morning Brew team members, beehiiv gives solo publishers SEO-friendly web archives, referral programs, and an ad network to monetize early.",
    category: "Email & Newsletters",
    categorySlug: "email-newsletters",
    pricingTier: "Freemium",
    startingPriceMonthly: 0,
    typicalPaidMonthly: 49,
    pricingNote: "Free up to 2,500 subscribers; Scale plan starts around $49/mo",
    websiteUrl: "https://www.beehiiv.com",
    featured: false,
    bestFor: ["Media Startups", "B2B Newsletters", "Curators"],
    pros: [
      "Built-in Ad Network and Boosts monetization",
      "Fast, clean SEO-indexed newsletter web archives",
      "Native referral program on paid tiers",
    ],
    cons: [
      "Less suited for complex e-commerce email flows",
      "Key monetization tools are gated behind paid tiers",
    ],
    alternativesTo: ["Substack", "Mailchimp", "Ghost"],
  },
  {
    slug: "activecampaign",
    name: "ActiveCampaign",
    tagline: "Deep email automation and lightweight CRM for scaling solo businesses.",
    description:
      "ActiveCampaign excels when your solo business relies on behavioral triggers, lead scoring, and multi-step B2B sales pipelines.",
    category: "Email & Newsletters",
    categorySlug: "email-newsletters",
    pricingTier: "Paid",
    startingPriceMonthly: 15,
    typicalPaidMonthly: 49,
    pricingNote: "Starts at $15/mo for 1,000 contacts; Plus plan ~$49/mo",
    websiteUrl: "https://www.activecampaign.com",
    featured: false,
    bestFor: ["B2B Consultants", "Agencies", "High-Ticket Coaches"],
    pros: [
      "Industry-leading conditional automation workflows",
      "Strong email deliverability track record",
      "Integrated CRM deals pipeline",
    ],
    cons: [
      "No permanent free tier",
      "Steeper learning curve for beginners",
    ],
    alternativesTo: ["HubSpot", "Mailchimp"],
  },
  {
    slug: "ghost",
    name: "Ghost",
    tagline: "Independent open-source publishing and paid newsletter platform.",
    description:
      "Ghost gives creators and media operators full ownership of their website, membership paywalls, and email newsletters with zero platform transaction fees.",
    category: "Email & Newsletters",
    categorySlug: "email-newsletters",
    pricingTier: "Paid",
    startingPriceMonthly: 9,
    typicalPaidMonthly: 25,
    pricingNote: "Ghost(Pro) Starter starts at $9/mo; Creator plan at $25/mo",
    websiteUrl: "https://ghost.org",
    featured: false,
    bestFor: ["Independent Publishers", "Paid Newsletters", "Tech Writers"],
    pros: [
      "0% platform transaction fees on paid memberships",
      "Built-in SEO, native newsletters, and custom themes",
      "Full data ownership and open-source portability",
    ],
    cons: [
      "No permanent free hosted tier on Ghost(Pro)",
      "Fewer visual automation flows than Kit or ActiveCampaign",
    ],
    alternativesTo: ["Substack", "WordPress", "Mailchimp"],
  },
  {
    slug: "webflow",
    name: "Webflow",
    tagline: "Visual web development platform with CMS and production-grade SEO.",
    description:
      "Webflow lets solopreneurs and designers build custom, fast-loading marketing websites and programmatic CMS directories without managing servers.",
    category: "Websites & Landing Pages",
    categorySlug: "websites-landing-pages",
    pricingTier: "Freemium",
    startingPriceMonthly: 0,
    typicalPaidMonthly: 23,
    pricingNote: "Free staging; CMS site plan at $23/mo billed annually",
    websiteUrl: "https://webflow.com",
    featured: false,
    bestFor: ["Designers", "Content-Heavy Sites", "SaaS Landing Pages"],
    pros: [
      "Pixel-level design control with clean semantic HTML",
      "Powerful CMS collections for SEO landing pages",
      "Fast global CDN hosting included",
    ],
    cons: [
      "Learning curve if you are unfamiliar with CSS box model",
      "CMS and localization add-ons can get pricey",
    ],
    alternativesTo: ["WordPress", "Wix", "Squarespace"],
  },
  {
    slug: "framer",
    name: "Framer",
    tagline: "Design and publish interactive startup websites at Figma-like speed.",
    description:
      "Framer is ideal for indie founders who want smooth animations, modern typography, and rapid landing page iteration.",
    category: "Websites & Landing Pages",
    categorySlug: "websites-landing-pages",
    pricingTier: "Freemium",
    startingPriceMonthly: 0,
    typicalPaidMonthly: 15,
    pricingNote: "Free subdomain; Mini/Basic site plans from $5–$15/mo",
    websiteUrl: "https://www.framer.com",
    featured: false,
    bestFor: ["Indie Hackers", "Micro-SaaS Founders", "Product Designers"],
    pros: [
      "Familiar canvas workflow for Figma users",
      "Polished templates and fluid motion effects",
      "Quick one-click publishing",
    ],
    cons: [
      "CMS is simpler than Webflow or WordPress",
      "Not meant for complex web applications",
    ],
    alternativesTo: ["WordPress", "Webflow", "Wix"],
  },
  {
    slug: "carrd",
    name: "Carrd",
    tagline: "Ultra-simple, responsive one-page sites starting at just $19 per year.",
    description:
      "Carrd is the fastest way to validate a side project, build a link-in-bio hub, or launch a clean waitlist page without monthly SaaS bloat.",
    category: "Websites & Landing Pages",
    categorySlug: "websites-landing-pages",
    pricingTier: "Freemium",
    startingPriceMonthly: 0,
    typicalPaidMonthly: 2,
    pricingNote: "Free for 3 sites; Pro Standard is $19/year (~$1.60/mo)",
    websiteUrl: "https://carrd.co",
    featured: false,
    bestFor: ["MVP Validation", "Waitlists", "Freelancer Portfolios"],
    pros: [
      "Unbeatable annual pricing ($19/year)",
      "Launch a custom domain page in under 20 minutes",
      "Supports Gumroad, Stripe, and email embeds",
    ],
    cons: [
      "Single-page architecture only (no multi-page blog)",
      "Basic styling options compared to Framer",
    ],
    alternativesTo: ["Linktree", "Wix", "Squarespace"],
  },
  {
    slug: "lemon-squeezy",
    name: "Lemon Squeezy",
    tagline: "Merchant of Record for selling SaaS subscriptions and digital downloads globally.",
    description:
      "Lemon Squeezy acts as your global Merchant of Record, handling VAT/sales tax compliance, fraud, license keys, and payouts to creators worldwide—even where Stripe isn't available.",
    category: "Payments & Digital Products",
    categorySlug: "payments-digital-products",
    pricingTier: "Free Tier",
    startingPriceMonthly: 0,
    typicalPaidMonthly: 0,
    pricingNote: "No monthly fee; 5% + $0.50 per transaction",
    websiteUrl: "https://www.lemonsqueezy.com",
    featured: true,
    bestFor: ["Global Micro-SaaS", "International Creators", "Software Licenses"],
    pros: [
      "Handles global VAT and sales tax automatically (Merchant of Record)",
      "Built-in affiliate program and software license key generator",
      "Supports payouts to countries without native Stripe",
    ],
    cons: [
      "Higher per-transaction fee than raw Stripe",
      "Payout verification can take a few days on first review",
    ],
    alternativesTo: ["Stripe", "Gumroad"],
  },
  {
    slug: "gumroad",
    name: "Gumroad",
    tagline: "Zero-friction storefront for ebooks, Notion templates, and digital downloads.",
    description:
      "Gumroad lets creators upload a digital file or membership and start accepting USD payments in minutes with built-in tax handling and marketplace discovery.",
    category: "Payments & Digital Products",
    categorySlug: "payments-digital-products",
    pricingTier: "Free Tier",
    startingPriceMonthly: 0,
    typicalPaidMonthly: 0,
    pricingNote: "No monthly fee; 10% flat fee on direct sales",
    websiteUrl: "https://gumroad.com",
    featured: false,
    bestFor: ["Template Makers", "Ebook Authors", "First-Time Creators"],
    pros: [
      "Fastest setup from zero to first USD sale",
      "Acts as Merchant of Record for global taxes",
      "Built-in affiliate links for your own products",
    ],
    cons: [
      "10% fee is steep once you scale past $1,000/mo",
      "Basic storefront customization",
    ],
    alternativesTo: ["Stripe", "Shopify", "Patreon"],
  },
  {
    slug: "paddle",
    name: "Paddle",
    tagline: "Complete billing infrastructure and Merchant of Record for B2B SaaS.",
    description:
      "Paddle powers checkout, invoicing, subscription upgrades, and global tax compliance for growing SaaS companies and developer tools.",
    category: "Payments & Digital Products",
    categorySlug: "payments-digital-products",
    pricingTier: "Free Tier",
    startingPriceMonthly: 0,
    typicalPaidMonthly: 0,
    pricingNote: "No monthly fee; 5% + $0.50 per transaction",
    websiteUrl: "https://www.paddle.com",
    featured: false,
    bestFor: ["B2B SaaS", "Developer Tools", "Desktop Apps"],
    pros: [
      "Handles B2B VAT invoices and wire transfers",
      "Strong chargeback and fraud protection",
      "No monthly fixed cost",
    ],
    cons: [
      "Strict onboarding approval for new SaaS businesses",
      "Not designed for simple PDF/template downloads",
    ],
    alternativesTo: ["Stripe", "Lemon Squeezy"],
  },
  {
    slug: "shopify",
    name: "Shopify",
    tagline: "The leading commerce platform for selling digital and physical products globally.",
    description:
      "Shopify powers solo brands and high-volume creator storefronts with reliable checkout, global payment gateways, and thousands of apps.",
    category: "Payments & Digital Products",
    categorySlug: "payments-digital-products",
    pricingTier: "Paid",
    startingPriceMonthly: 29,
    typicalPaidMonthly: 39,
    pricingNote: "Basic plan starts at $29/mo billed annually ($39/mo monthly)",
    websiteUrl: "https://www.shopify.com",
    featured: false,
    bestFor: ["E-commerce Creators", "Merch Brands", "Digital + Physical Stores"],
    pros: [
      "Highest-converting checkout in e-commerce",
      "Scales effortlessly from 1 product to global brand",
      "Massive ecosystem of themes and automation apps",
    ],
    cons: [
      "Monthly subscription plus app costs can add up",
      "Overkill if you only sell a single PDF or Notion template",
    ],
    alternativesTo: ["Gumroad", "Squarespace", "WordPress"],
  },
  {
    slug: "payhip",
    name: "Payhip",
    tagline: "Zero-monthly-fee storefront for ebooks, courses, and digital downloads.",
    description:
      "Payhip lets creators sell digital downloads, courses, and memberships with automatic EU/UK VAT handling and only a 5% fee on the free plan.",
    category: "Payments & Digital Products",
    categorySlug: "payments-digital-products",
    pricingTier: "Freemium",
    startingPriceMonthly: 0,
    typicalPaidMonthly: 29,
    pricingNote: "Free Forever (5% tx fee); Plus at $29/mo (2% fee); Pro at $99/mo (0% fee)",
    websiteUrl: "https://payhip.com",
    featured: false,
    bestFor: ["Ebook Authors", "Digital Creators", "Gumroad Switchers"],
    pros: [
      "Half the transaction fee of Gumroad on the free plan (5% vs 10%)",
      "Built-in EU & UK VAT collection and remittance",
      "Supports courses, coaching, and software license keys",
    ],
    cons: [
      "Less organic marketplace discovery than Gumroad Discover",
      "Storefront themes are fairly simple",
    ],
    alternativesTo: ["Gumroad", "Podia", "Teachable"],
  },
  {
    slug: "whop",
    name: "Whop",
    tagline: "Modern marketplace and checkout for digital communities, courses, and software.",
    description:
      "Whop gives creators, SaaS makers, and paid communities a high-converting checkout with built-in marketplace discovery and global payouts.",
    category: "Payments & Digital Products",
    categorySlug: "payments-digital-products",
    pricingTier: "Free Tier",
    startingPriceMonthly: 0,
    typicalPaidMonthly: 0,
    pricingNote: "No monthly fee; ~3% + payment processing per sale",
    websiteUrl: "https://whop.com",
    featured: false,
    bestFor: ["Paid Communities", "Digital Downloads", "Discord / SaaS Access"],
    pros: [
      "Lower transaction fee than Gumroad's 10% flat cut",
      "Built-in marketplace discovery for digital products",
      "Handles Discord, Telegram, and course gating natively",
    ],
    cons: [
      "Marketplace skews toward trading, AI, and creator niches",
      "Less suited for traditional B2B SaaS invoicing",
    ],
    alternativesTo: ["Gumroad", "Patreon", "Circle"],
  },
  {
    slug: "teachable",
    name: "Teachable",
    tagline: "Structured online course and coaching platform with built-in tax handling.",
    description:
      "Teachable helps educators package video courses, quizzes, and coaching cohorts with flexible pricing plans and global tax compliance.",
    category: "Courses & Communities",
    categorySlug: "courses-communities",
    pricingTier: "Freemium",
    startingPriceMonthly: 0,
    typicalPaidMonthly: 59,
    pricingNote: "Free plan available; Basic/Pro plans from $59/mo",
    websiteUrl: "https://teachable.com",
    featured: false,
    bestFor: ["Online Educators", "Technical Instructors", "Coaches"],
    pros: [
      "Clean student learning experience and progress tracking",
      "Handles EU/global VAT on course sales",
      "Supports upsells, bundles, and payment plans",
    ],
    cons: [
      "Transaction fees apply on lower-tier plans",
      "Community features are basic compared to Circle",
    ],
    alternativesTo: ["Kajabi", "Udemy", "Podia"],
  },
  {
    slug: "circle",
    name: "Circle",
    tagline: "All-in-one community platform for paid memberships, events, and courses.",
    description:
      "Circle brings discussions, live streams, member directories, and gated courses into one branded space that boosts retention.",
    category: "Courses & Communities",
    categorySlug: "courses-communities",
    pricingTier: "Paid",
    startingPriceMonthly: 89,
    typicalPaidMonthly: 89,
    pricingNote: "Professional plan starts at $89/mo",
    websiteUrl: "https://circle.so",
    featured: false,
    bestFor: ["Paid Communities", "Cohort Courses", "Masterminds"],
    pros: [
      "Modern, distraction-free UX compared to Facebook Groups",
      "Native iOS/Android mobile apps",
      "Rich workflows and member paywalls",
    ],
    cons: [
      "Higher starting price for early-stage creators",
      "No permanent free tier",
    ],
    alternativesTo: ["Discord", "Patreon", "Kajabi"],
  },
  {
    slug: "podia",
    name: "Podia",
    tagline: "Friendly storefront for courses, downloads, webinars, and email.",
    description:
      "Podia offers an approachable dashboard to sell digital downloads, courses, and simple memberships alongside built-in email marketing.",
    category: "Courses & Communities",
    categorySlug: "courses-communities",
    pricingTier: "Paid",
    startingPriceMonthly: 39,
    typicalPaidMonthly: 39,
    pricingNote: "Mover plan starts at $39/mo (5% fee) or Shaker at $89/mo (0% fee)",
    websiteUrl: "https://www.podia.com",
    featured: false,
    bestFor: ["Solo Creators", "Digital Educators", "Minimalists"],
    pros: [
      "Very easy to set up without technical skills",
      "Combines website, courses, downloads, and email",
      "Clean checkout flow",
    ],
    cons: [
      "5% transaction fee on the Mover tier",
      "Less flexible design than Webflow",
    ],
    alternativesTo: ["Kajabi", "Gumroad", "Teachable"],
  },
  {
    slug: "skool",
    name: "Skool",
    tagline: "Gamified community, courses, and recurring membership platform.",
    description:
      "Skool combines discussions, classroom modules, calendars, and leaderboards into one addictive community hub that keeps paid members retained.",
    category: "Courses & Communities",
    categorySlug: "courses-communities",
    pricingTier: "Paid",
    startingPriceMonthly: 9,
    typicalPaidMonthly: 99,
    pricingNote: "Hobby plan at $9/mo; Pro plan at $99/mo with lower transaction fees",
    websiteUrl: "https://www.skool.com",
    featured: true,
    bestFor: ["Community Builders", "Coaches", "Paid Masterminds"],
    pros: [
      "Built-in gamification and leaderboards boost retention",
      "Simple, distraction-free UX on web and mobile",
      "Organic discovery inside Skool's marketplace",
    ],
    cons: [
      "Minimal branding and layout customization",
      "No built-in email marketing sequences",
    ],
    alternativesTo: ["Circle", "Discord", "Kajabi"],
  },
  {
    slug: "kajabi",
    name: "Kajabi",
    tagline: "All-in-one knowledge commerce suite for high-ticket courses and coaching.",
    description:
      "Kajabi bundles website pages, video courses, email funnels, podcasts, and checkout into one unified platform for established educators.",
    category: "Courses & Communities",
    categorySlug: "courses-communities",
    pricingTier: "Paid",
    startingPriceMonthly: 69,
    typicalPaidMonthly: 149,
    pricingNote: "Kickstarter starts at $69/mo; Basic plan at $149/mo",
    websiteUrl: "https://kajabi.com",
    featured: false,
    bestFor: ["Established Educators", "High-Ticket Coaches", "All-in-One Creators"],
    pros: [
      "0% transaction fees across all plans",
      "Replaces website, email, funnel, and course tools",
      "Polished mobile app for students",
    ],
    cons: [
      "Premium monthly pricing compared to Systeme.io or Podia",
      "No permanent free tier",
    ],
    alternativesTo: ["Teachable", "ClickFunnels", "Podia"],
  },
  {
    slug: "make",
    name: "Make",
    tagline: "Visual workflow automation that costs a fraction of Zapier.",
    description:
      "Make lets solopreneurs connect webhooks, Notion, Airtable, Stripe, and AI APIs using a visual drag-and-drop scenario builder.",
    category: "Automation & Workflows",
    categorySlug: "automation-workflows",
    pricingTier: "Freemium",
    startingPriceMonthly: 0,
    typicalPaidMonthly: 9,
    pricingNote: "Free 1,000 ops/mo; Core plan starts at $9/mo for 10,000 ops",
    websiteUrl: "https://www.make.com",
    featured: false,
    bestFor: ["No-Code Builders", "AI Workflows", "Cost-Conscious Founders"],
    pros: [
      "Significantly cheaper per operation than Zapier",
      "Powerful branching, iterators, and JSON/API handling",
      "Visual scenario debugging",
    ],
    cons: [
      "Slightly steeper initial learning curve than Zapier",
      "Fewer niche SaaS connectors than Zapier",
    ],
    alternativesTo: ["Zapier"],
  },
  {
    slug: "zapier",
    name: "Zapier",
    tagline: "The largest no-code automation connector with 7,000+ SaaS integrations.",
    description:
      "Zapier connects virtually every business app on the market with simple trigger-action rules that anyone can set up in minutes.",
    category: "Automation & Workflows",
    categorySlug: "automation-workflows",
    pricingTier: "Freemium",
    startingPriceMonthly: 0,
    typicalPaidMonthly: 20,
    pricingNote: "Free for 100 tasks/mo; Professional starts around $19.99/mo",
    websiteUrl: "https://zapier.com",
    featured: false,
    bestFor: ["Non-Technical Founders", "Operations", "Quick Integrations"],
    pros: [
      "Unmatched library of 7,000+ app integrations",
      "Very easy two-step setup",
      "Reliable enterprise-grade uptime",
    ],
    cons: [
      "Gets expensive quickly at high task volumes",
      "Multi-step Zaps require paid plans",
    ],
    alternativesTo: ["Make"],
  },
  {
    slug: "n8n",
    name: "n8n",
    tagline: "AI-native workflow automation with visual nodes and self-hosting option.",
    description:
      "n8n lets technical solopreneurs and AI builders chain LLMs, webhooks, APIs, and databases with execution-based pricing instead of per-task fees.",
    category: "Automation & Workflows",
    categorySlug: "automation-workflows",
    pricingTier: "Freemium",
    startingPriceMonthly: 0,
    typicalPaidMonthly: 20,
    pricingNote: "Free self-hosted Community edition; Cloud Starter from $20/mo",
    websiteUrl: "https://n8n.io",
    featured: false,
    bestFor: ["AI Builders", "Technical Solopreneurs", "High-Volume Workflows"],
    pros: [
      "Significantly cheaper at scale than Zapier",
      "Native AI agent nodes, JavaScript/Python code, and HTTP requests",
      "Can be self-hosted for free or run on managed n8n Cloud",
    ],
    cons: [
      "Requires basic understanding of APIs and JSON",
      "Self-hosting requires managing your own server",
    ],
    alternativesTo: ["Zapier", "Make"],
  },
  {
    slug: "plausible",
    name: "Plausible Analytics",
    tagline: "Lightweight, cookie-free web analytics under 1KB—no GDPR banner needed.",
    description:
      "Plausible gives solo founders clear traffic, referral, and goal conversion metrics in a single-page dashboard without slowing down SEO.",
    category: "Analytics & SEO",
    categorySlug: "analytics-seo",
    pricingTier: "Paid",
    startingPriceMonthly: 9,
    typicalPaidMonthly: 9,
    pricingNote: "Starts at $9/mo for up to 10k monthly pageviews",
    websiteUrl: "https://plausible.io",
    featured: false,
    bestFor: ["SEO Sites", "Micro-SaaS", "Privacy-Focused Creators"],
    pros: [
      "Tiny script (<1KB) keeps Core Web Vitals fast",
      "No cookie consent banners required",
      "Simple, actionable dashboard",
    ],
    cons: [
      "No free cloud tier (30-day trial only)",
      "Less granular funnel reporting than GA4",
    ],
    alternativesTo: ["Google Analytics"],
  },
  {
    slug: "notion",
    name: "Notion",
    tagline: "All-in-one workspace for docs, SOPs, CRMs, and digital product templates.",
    description:
      "Notion lets solopreneurs manage projects, publish public help docs, and build sellable Notion templates without juggling five separate productivity apps.",
    category: "Productivity & Ops",
    categorySlug: "productivity-ops",
    pricingTier: "Freemium",
    startingPriceMonthly: 0,
    typicalPaidMonthly: 10,
    pricingNote: "Free for individuals; Plus plan at $10/mo per seat",
    websiteUrl: "https://www.notion.so",
    featured: false,
    bestFor: ["Solo Operators", "Template Creators", "Remote Teams"],
    pros: [
      "Generous free tier for solo founders",
      "Flexible databases for lightweight CRM and content calendars",
      "Easy to package and sell Notion templates on Gumroad",
    ],
    cons: [
      "Can feel slow on very large databases",
      "Requires initial setup time to avoid clutter",
    ],
    alternativesTo: ["Trello", "Asana", "Confluence"],
  },
  {
    slug: "tally",
    name: "Tally",
    tagline: "Simple, Notion-like form builder with 99% of features free.",
    description:
      "Tally lets creators build waitlists, lead-capture forms, and client intake flows with unlimited forms and submissions on the free plan.",
    category: "Productivity & Ops",
    categorySlug: "productivity-ops",
    pricingTier: "Freemium",
    startingPriceMonthly: 0,
    typicalPaidMonthly: 29,
    pricingNote: "Unlimited free forms & submissions; Pro plan at $29/mo",
    websiteUrl: "https://tally.so",
    featured: false,
    bestFor: ["Waitlists", "Client Onboarding", "Feedback Forms"],
    pros: [
      "Unlimited forms and responses on the free plan",
      "Clean, fast Notion-style block editor",
      "Built-in Stripe payments and conditional logic for free",
    ],
    cons: [
      "Custom domains and removing Tally branding require Pro",
      "Fewer native enterprise integrations than Typeform",
    ],
    alternativesTo: ["Typeform", "Google Forms"],
  },
  {
    slug: "cal-com",
    name: "Cal.com",
    tagline: "Open-source scheduling infrastructure for consultants and solo founders.",
    description:
      "Cal.com handles discovery calls, paid consultations, and calendar routing with a generous free tier for individuals.",
    category: "Productivity & Ops",
    categorySlug: "productivity-ops",
    pricingTier: "Freemium",
    startingPriceMonthly: 0,
    typicalPaidMonthly: 15,
    pricingNote: "Free for individuals; Team plans start at $15/mo",
    websiteUrl: "https://cal.com",
    featured: false,
    bestFor: ["Consultants", "Coaches", "Freelancers"],
    pros: [
      "Free individual plan with unlimited event types",
      "Supports paid bookings via Stripe",
      "Clean, customizable booking links",
    ],
    cons: [
      "Team routing features require paid tiers",
      "Initial timezone/availability setup has many options",
    ],
    alternativesTo: ["Calendly"],
  },
  {
    slug: "elevenlabs",
    name: "ElevenLabs",
    tagline: "Realistic AI voice generation and dubbing for creators and educators.",
    description:
      "ElevenLabs enables faceless YouTube creators, course makers, and podcasters to generate studio-grade voiceovers and multilingual dubs in minutes.",
    category: "Productivity & Ops",
    categorySlug: "productivity-ops",
    pricingTier: "Freemium",
    startingPriceMonthly: 0,
    typicalPaidMonthly: 22,
    pricingNote: "Free 10k chars/mo; Creator plan starts at $22/mo",
    websiteUrl: "https://elevenlabs.io",
    featured: false,
    bestFor: ["Faceless Creators", "Course Makers", "Video Editors"],
    pros: [
      "Industry-leading natural voice quality",
      "Supports 29+ languages and voice cloning",
      "Fast API for automated content workflows",
    ],
    cons: [
      "Character credits burn quickly on long-form scripts",
      "Commercial rights require a paid plan",
    ],
    alternativesTo: ["Murf AI", "Descript"],
  },
];

export function getAllAlternativeTargets(): { slug: string; name: string; count: number }[] {
  const counts = new Map<string, { name: string; count: number }>();
  for (const tool of TOOLS) {
    for (const target of tool.alternativesTo) {
      const slug = target.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
      const existing = counts.get(slug);
      if (existing) {
        existing.count += 1;
      } else {
        counts.set(slug, { name: target, count: 1 });
      }
    }
  }
  return Array.from(counts.entries())
    .map(([slug, data]) => ({ slug, ...data }))
    .sort((a, b) => b.count - a.count);
}
